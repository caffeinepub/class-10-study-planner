import Map "mo:core/Map";
import Text "mo:core/Text";
import Bool "mo:core/Bool";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // ────── User Profile ─────────────────────────────────────────────────────

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get their profile");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // ────── Domain Model ──────────────────────────────────────────────────────

  type PlannerEntry = {
    date : Text; // "YYYY-MM-DD"
    subject : Text;
    title : Text;
    notes : Text;
    completed : Bool;
  };

  module PlannerEntry {
    public func compare(entry1 : PlannerEntry, entry2 : PlannerEntry) : Order.Order {
      switch (Text.compare(entry1.date, entry2.date)) {
        case (#equal) { Text.compare(entry1.title, entry2.title) };
        case (order) { order };
      };
    };
  };

  type CustomizationSettings = {
    plannerName : Text;
    backgroundTheme : Text;
    colorScheme : Text;
    fontStyle : Text;
  };

  type Sticker = {
    id : Text;
    name : Text;
    emoji : ?Text;
    image : ?Storage.ExternalBlob;
    category : Text;
  };

  type StickerPlacement = {
    stickerId : Text;
    date : Text;
    position : (Nat, Nat); // (x, y) coordinates
  };

  // ────── Persistent Storage ────────────────────────────────────────────────

  let plannerEntries = Map.empty<Principal, Map.Map<Text, PlannerEntry>>();
  let customizationSettings = Map.empty<Principal, CustomizationSettings>();
  let stickers = Map.empty<Principal, Map.Map<Text, Sticker>>();
  let stickerPlacements = Map.empty<Principal, Map.Map<Text, [StickerPlacement]>>();

  // ────── Planner Entry Operations ──────────────────────────────────────────

  public shared ({ caller }) func createPlannerEntry(date : Text, subject : Text, title : Text, notes : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create planner entries");
    };

    if (date < "2026-03-01" or date > "2027-02-28") {
      Runtime.trap("Date must be within the range March 2026 - February 2027");
    };

    let entry : PlannerEntry = {
      date;
      subject;
      title;
      notes;
      completed = false;
    };

    let userEntries = switch (plannerEntries.get(caller)) {
      case (null) { Map.empty<Text, PlannerEntry>() };
      case (?entries) { entries };
    };

    userEntries.add(date # "-" # title, entry);
    plannerEntries.add(caller, userEntries);
  };

  public shared ({ caller }) func updatePlannerEntry(date : Text, title : Text, subject : Text, notes : Text, completed : Bool) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update planner entries");
    };

    let userEntries = switch (plannerEntries.get(caller)) {
      case (null) { Runtime.trap("No entries found for user") };
      case (?entries) { entries };
    };

    let entryKey = date # "-" # title;
    let _ = switch (userEntries.get(entryKey)) {
      case (null) { Runtime.trap("No entry found for given date and title") };
      case (?e) { e };
    };

    let updatedEntry : PlannerEntry = {
      date;
      subject;
      title;
      notes;
      completed;
    };

    userEntries.add(entryKey, updatedEntry);
  };

  public query ({ caller }) func getPlannerEntries() : async [PlannerEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can retrieve planner entries");
    };

    let userEntries = switch (plannerEntries.get(caller)) {
      case (null) { Map.empty<Text, PlannerEntry>() };
      case (?entries) { entries };
    };

    userEntries.values().toArray().sort();
  };

  // ────── Customization Operations ──────────────────────────────────────────

  public shared ({ caller }) func updateCustomizationSettings(plannerName : Text, backgroundTheme : Text, colorScheme : Text, fontStyle : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update customization settings");
    };

    let settings : CustomizationSettings = {
      plannerName;
      backgroundTheme;
      colorScheme;
      fontStyle;
    };

    customizationSettings.add(caller, settings);
  };

  public query ({ caller }) func getCustomizationSettings() : async ?CustomizationSettings {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can retrieve customization settings");
    };

    customizationSettings.get(caller);
  };

  // ────── Sticker Operations ────────────────────────────────────────────────

  public shared ({ caller }) func addSticker(id : Text, name : Text, emoji : ?Text, image : ?Storage.ExternalBlob, category : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add stickers");
    };

    let sticker : Sticker = {
      id;
      name;
      emoji;
      image;
      category;
    };

    let userStickers = switch (stickers.get(caller)) {
      case (null) { Map.empty<Text, Sticker>() };
      case (?s) { s };
    };

    userStickers.add(id, sticker);
    stickers.add(caller, userStickers);
  };

  public query ({ caller }) func getStickers() : async [Sticker] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can retrieve stickers");
    };

    let userStickers = switch (stickers.get(caller)) {
      case (null) { Map.empty<Text, Sticker>() };
      case (?s) { s };
    };

    userStickers.values().toArray();
  };

  public shared ({ caller }) func placeSticker(date : Text, stickerId : Text, position : (Nat, Nat)) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can place stickers");
    };

    let placement : StickerPlacement = {
      stickerId;
      date;
      position;
    };

    let currentPlacements = switch (stickerPlacements.get(caller)) {
      case (null) { Map.empty<Text, [StickerPlacement]>() };
      case (?placements) { placements };
    };

    let existing = switch (currentPlacements.get(date)) {
      case (null) { [] };
      case (?arr) { arr };
    };

    currentPlacements.add(date, existing.concat([placement]));
    stickerPlacements.add(caller, currentPlacements);
  };

  public query ({ caller }) func getStickerPlacements(date : Text) : async [StickerPlacement] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can retrieve sticker placements");
    };

    switch (stickerPlacements.get(caller)) {
      case (null) { [] };
      case (?userPlacements) {
        switch (userPlacements.get(date)) {
          case (null) { [] };
          case (?placements) { placements };
        };
      };
    };
  };
};
