import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  // Types & Comparison Functions
  type Email = {
    address : Text;
    timestamp : Nat;
  };

  module Email {
    public func compare(email1 : Email, email2 : Email) : Order.Order {
      switch (Nat.compare(email1.timestamp, email2.timestamp)) {
        case (#equal) { Text.compare(email1.address, email2.address) };
        case (order) { order };
      };
    };

    public func compareByAddress(email1 : Email, email2 : Email) : Order.Order {
      Text.compare(email1.address, email2.address);
    };
  };

  type Inquiry = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Nat;
  };

  module Inquiry {
    public func compare(inquiry1 : Inquiry, inquiry2 : Inquiry) : Order.Order {
      switch (Nat.compare(inquiry1.timestamp, inquiry2.timestamp)) {
        case (#equal) { Text.compare(inquiry1.email, inquiry2.email) };
        case (order) { order };
      };
    };
  };

  // Persistent State
  let emailList = List.empty<Email>();
  let inquiriesMap = Map.empty<Principal, Inquiry>();

  // Newsletter Feature
  public shared ({ caller }) func addEmail(address : Text, timestamp : Nat) : async () {
    let newEmail = {
      address;
      timestamp;
    };
    emailList.add(newEmail);
  };

  func validateAdmin(caller : Principal) {
    if (not caller.isController()) {
      Runtime.trap("Unauthorized: Only admin can access this function.");
    };
  };

  public shared ({ caller }) func getEmails() : async [Email] {
    validateAdmin(caller);
    emailList.toArray();
  };

  // Contact Inquiry Feature
  public shared ({ caller }) func addInquiry(name : Text, email : Text, phone : Text, message : Text, timestamp : Nat) : async () {
    let newInquiry = {
      name;
      email;
      phone;
      message;
      timestamp;
    };
    inquiriesMap.add(caller, newInquiry);
  };

  public shared ({ caller }) func getInquiries() : async [Inquiry] {
    validateAdmin(caller);
    inquiriesMap.values().toArray();
  };
};
