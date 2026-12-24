import React, { useEffect, useState } from "react";
import instance from "../axios";

const Profile = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    gender: "",
    address: "",
  });

  const [profilePicture, setProfilePicture] = useState(null);
  const [preview, setPreview] = useState("");

  // Fetch User Details
  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await instance.get("/auth/getUser");

        const userData = response.data.user;

        setUser({
          name: userData.name || "",
          email: userData.email || "",
          gender: userData.gender || "",
          address: userData.address || "",
        });

        setPreview(userData.profilePicture || "");
      } catch (error) {
        console.log(error);
      }
    }

    fetchUser();
  }, []);

  // Handle Input
  function handleChange(e) {
    const { name, value } = e.target;

    setUser({
      ...user,
      [name]: value,
    });
  }

  // Handle Image
  function handleImageChange(e) {
    const file = e.target.files[0];

    if (file) {
      setProfilePicture(file);
      setPreview(URL.createObjectURL(file));
    }
  }

  // Update Profile
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", user.name);
      formData.append("email", user.email);
      formData.append("gender", user.gender);
      formData.append("address", user.address);

      if (profilePicture) {
        formData.append("profilePicture", profilePicture);
      }

      const response = await instance.put("/auth/updateUser", formData);

      setUser({
        name: response.data.user.name,
        email: response.data.user.email,
        gender: response.data.user.gender || "",
        address: response.data.user.address || "",
      });

      setPreview(response.data.user.profilePicture);
      setProfilePicture(null);
      console.log(user);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="profile-container">
      <form onSubmit={handleSubmit}>
        <div>
          <img
            src={preview || ""}
            // alt="Profile"
            width="120"
            height="120"
          />

          <input type="file" onChange={handleImageChange} />
        </div>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={user.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
        />

        <select name="gender" value={user.gender} onChange={handleChange}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <textarea
          name="address"
          placeholder="Address"
          value={user.address}
          onChange={handleChange}
        />

        <button type="submit">Update Profile</button>
      </form>
    </div>
  );
};

export default Profile;
