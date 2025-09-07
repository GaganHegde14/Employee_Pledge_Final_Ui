import React, { useState } from "react";
import "../styles/TrainingVideos1.css";
import ViewPoliciesIcon from "../assets/svg/viewpolice.svg";

const TrainingVideos = () => {
  const [isComplianceChecked, setIsComplianceChecked] = useState(false);
  const [checkboxText, setCheckboxText] = useState(
    "I have attended the online annual compliance training videos and hereby ensure compliance of the same"
  );

  const handleComplianceCheck = () => {
    setIsComplianceChecked(!isComplianceChecked);
  };

  return (
    <div className="training-videos-container">
      {/* Main Blue Rectangle Container */}
      <div className="main-rectangle">
        {/* Main Training Title */}
        <h2 className="main-training-title">Self Essential Training Videos</h2>

        {/* Training Progress Bar */}
        <div className="training-progress-bar">
          {/* Single Background Container */}
          <div className="progress-bar-container">
            {/* Understanding Compliance - Active/Completed (Blue) */}
            <div className="progress-module active">
              <span className="progress-module-text">
                Understanding Compliance
              </span>
            </div>

            {/* Understanding Compliance Generative AI - In Progress */}
            <div className="progress-module">
              <span className="progress-module-text">
                Understanding Compliance Generative AI & AI Ethics (R&D)
              </span>
            </div>

            {/* Privacy Training - In Progress */}
            <div className="progress-module">
              <span className="progress-module-text">Privacy Training</span>
            </div>

            {/* SRI-B POSH Training - Completed */}
            <div className="progress-module">
              <span className="progress-module-text">SRI-B POSH Training</span>
            </div>

            {/* Contract Management - Completed */}
            <div className="progress-module">
              <span className="progress-module-text">Contract Management</span>
            </div>
          </div>
        </div>

        {/* Training Videos White Box Section */}
        <div className="training-videos-white-box">
          <div className="training-videos-title">
            Self Essential Training Videos
          </div>
        </div>

        {/* Compliance Checkbox */}
        <div className="compliance-checkbox">
          <label className="checkbox-container">
            <input
              type="checkbox"
              checked={isComplianceChecked}
              onChange={handleComplianceCheck}
              className="checkbox-input"
            />
            <span className="checkbox-text">{checkboxText}</span>
          </label>
        </div>
      </div>

      {/* Action Bar - Below the light blue rectangle */}
      <div className="action-bar">
        <div className="view-policies-link">
          <img
            src={ViewPoliciesIcon}
            alt="View Policies"
            width="20"
            height="20"
          />
          <span>View Policies</span>
        </div>
      </div>
    </div>
  );
};

export default TrainingVideos;
