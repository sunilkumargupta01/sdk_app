import { useState } from "react";
import React from "react";
import "./Profile.css";
import { toast } from "react-toastify";

const Profile = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    // Call API or update state here
    console.log("name:", name);
    console.log("email:", email );
    console.log("date:", selectedDate);
    toast.success("Profile Updated");
    console.log("Profile Updated");
  };

  return (
    <div className="main-profile">
      <div className="profile">
        <div className="profile-heading">
          <h1>Profile & Authentication</h1>
          <p>Manage your account and authentication settings</p>
        </div>
        <div className="middle-part">
          <div className="middle-first-part">
            <div className="form-heading">
              <h2>User Information</h2>
            </div>
            <form onSubmit={handleSubmit}>
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                placeholder="Your Full Name"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                placeholder="Your Email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label htmlFor="">Role</label>
              <p>admin</p>
              <label htmlFor="date">Member Since</label>
              <input
                type="date"
                id="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
              <button type="submit">Update Profile</button>
            </form>
          </div>
          <div className="middle-second-part">
            <div className="second-part-list">
              <h2>Account Details</h2>
              <h4>User ID</h4>
              <p>6914102c8ac0a873ecc20b3c</p>
              <h4>Last Updated</h4>
              <p>Nov 12, 2025 12:01</p>
            </div>
            <div className="second-part-list green-part">
              <h2>SDK Features</h2>
              <ul>
                <li>Secure Authentication</li>
                <li>Profile Management</li>
                <li>Role-Based Access</li>
                <li>Auto Session Handling</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="bottom-div">
          <div className="bottom-div-list">
            <p className="first-para">base44.auth.me()</p>
            <p className="second-para">Get current authenticated user data</p>
          </div>
          <div className="bottom-div-list">
            <p className="first-para">base44.auth.updateMe(data)</p>
            <p className="second-para">
              Update current user's profile information
            </p>
          </div>
          <div className="bottom-div-list">
            <p className="first-para">base44.auth.logout()</p>
            <p className="second-para">
              Logout and clear authentication session
            </p>
          </div>
          <div className="bottom-div-list">
            <p className="first-para">base44.auth.isAuthenticated()</p>
            <p className="second-para">
              Check if user is currently authenticated
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
