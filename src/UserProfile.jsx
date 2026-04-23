import { useState } from "react";

function UserProfile() {
  // Main user profile state (nested object)
  const [userProfile, setUserProfile] = useState({
    name: "John Doe",
    email: "john@example.com",
    address: {
      street: "123 Main St",
      city: "Seattle",
      country: "USA"
    }
  });

  // Input field states
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

 function updateAddress(newStreet, newCity, newCountry) {
  setUserProfile(prevProfile => ({
    ...prevProfile,
    address: {
      ...prevProfile.address,
      street: newStreet || prevProfile.address.street,
      city: newCity || prevProfile.address.city,
      country: newCountry || prevProfile.address.country
    }
  }));
}

  return (
  <div className="container">
    <h2>Update Address</h2>

    <input
      type="text"
      placeholder="Street"
      value={street}
      onChange={(e) => setStreet(e.target.value)}
    />

    <input
      type="text"
      placeholder="City"
      value={city}
      onChange={(e) => setCity(e.target.value)}
    />

    <input
      type="text"
      placeholder="Country"
      value={country}
      onChange={(e) => setCountry(e.target.value)}
    />

    <button
    disabled={!street && !city && !country}
    onClick={() => {
        updateAddress(street, city, country);
        setStreet("");
        setCity("");
        setCountry("");
    }}
    >
  Update Address
</button>

    <div className="profile">
      <h2>Current Profile</h2>
      <p><strong>Name:</strong> {userProfile.name}</p>
      <p><strong>Email:</strong> {userProfile.email}</p>
      <p><strong>Street:</strong> {userProfile.address.street}</p>
      <p><strong>City:</strong> {userProfile.address.city}</p>
      <p><strong>Country:</strong> {userProfile.address.country}</p>
    </div>
  </div>
);
}

export default UserProfile;