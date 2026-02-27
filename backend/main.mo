import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

actor {
  type ContactFormSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
  };

  module ContactFormSubmission {
    public func compare(submission1 : ContactFormSubmission, submission2 : ContactFormSubmission) : Order.Order {
      Text.compare(submission1.name, submission2.name);
    };
  };

  type ContactDetails = {
    address : Text;
    email : Text;
    phone : Text;
  };

  let contactMap = Map.empty<Text, ContactFormSubmission>();

  let contactDetails : ContactDetails = {
    address = "123 Main Street";
    email = "contact@example.com";
    phone = "+1 234 567 8900";
  };

  public query ({ caller }) func getContactDetails() : async ContactDetails {
    contactDetails;
  };

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, phone : Text, message : Text) : async () {
    let submission : ContactFormSubmission = {
      name;
      email;
      phone;
      message;
    };
    contactMap.add(name, submission);
  };

  public query ({ caller }) func getContactFormSubmission(name : Text) : async ContactFormSubmission {
    switch (contactMap.get(name)) {
      case (null) { Runtime.trap("Contact form submission does not exist") };
      case (?submission) { submission };
    };
  };

  public query ({ caller }) func getAllContactFormSubmissions() : async [ContactFormSubmission] {
    contactMap.values().toArray().sort();
  };
};
