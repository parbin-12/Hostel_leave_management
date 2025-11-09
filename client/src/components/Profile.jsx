import React, { useEffect, useState } from "react";
import API from "../api/axios";

export default function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/users/profile");
        setProfile(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, []);

  if (!profile)
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading profile...</p>

        <style jsx>{`
          .loading-screen {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 60vh;
            font-family: "Inter", sans-serif;
            color: #555;
          }

          .spinner {
            width: 40px;
            height: 40px;
            border: 4px solid #ddd;
            border-top: 4px solid #667eea;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }

          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }
        `}</style>
      </div>
    );

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <div className="avatar">{profile.name?.charAt(0).toUpperCase()}</div>
        <h2>{profile.name}</h2>
        <p className="email">{profile.email}</p>
        <span className={`role ${profile.role}`}>{profile.role}</span>
      </div>

      {/* Profile Styles */}
      <style jsx>{`
        .profile-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 70vh;
          background: linear-gradient(135deg, #f8fafc, #edf2f7);
          padding: 20px;
          font-family: "Inter", sans-serif;
        }

        .profile-card {
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(12px);
          border-radius: 20px;
          padding: 40px;
          width: 100%;
          max-width: 400px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          text-align: center;
          transition: all 0.3s ease-in-out;
        }

        .profile-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
        }

        .avatar {
          width: 90px;
          height: 90px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          font-weight: bold;
          margin: 0 auto 20px;
          box-shadow: 0 4px 10px rgba(118, 75, 162, 0.4);
        }

        h2 {
          color: #2d3748;
          font-size: 1.4rem;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .email {
          color: #4a5568;
          font-size: 0.95rem;
          margin-bottom: 20px;
        }

        .role {
          display: inline-block;
          padding: 6px 14px;
          border-radius: 12px;
          font-weight: 600;
          text-transform: capitalize;
          color: white;
        }

        .role.admin {
          background: linear-gradient(135deg, #f56565, #fc8181);
        }

        .role.teacher {
          background: linear-gradient(135deg, #38b2ac, #81e6d9);
        }

        .role.student {
          background: linear-gradient(135deg, #667eea, #764ba2);
        }

        @media (max-width: 600px) {
          .profile-card {
            padding: 30px 20px;
          }

          h2 {
            font-size: 1.2rem;
          }

          .avatar {
            width: 75px;
            height: 75px;
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
}
