import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaTwitter, FaEnvelope, FaUserPlus } from 'react-icons/fa';
import './UserCard.css';

const UserCard = ({ user }) => {
  return (
    <motion.div
      className="user-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ 
        scale: 1.03, 
        y: -8, 
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" 
      }}
    >
      <div className="card-header">
        <div className="avatar-wrapper">
          <img src={user.avatar} alt={user.name} className="avatar" />
        </div>
      </div>
      
      <div className="card-body">
        <h3 className="user-name">{user.name}</h3>
        <p className="job-title">{user.jobTitle}</p>
        <p className="bio">{user.bio}</p>
        
        <div className="social-links">
          <a href={user.social.linkedin} aria-label="LinkedIn" className="social-icon" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
          <a href={user.social.github} aria-label="GitHub" className="social-icon" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          <a href={user.social.twitter} aria-label="Twitter" className="social-icon" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
        </div>
      </div>
      
      <div className="card-footer">
        <motion.button 
          className="btn btn-primary"
          whileTap={{ scale: 0.95 }}
        >
          <FaUserPlus className="btn-icon" /> Follow
        </motion.button>
        <motion.button 
          className="btn btn-secondary"
          whileTap={{ scale: 0.95 }}
        >
          <FaEnvelope className="btn-icon" /> Message
        </motion.button>
      </div>
    </motion.div>
  );
};

export default UserCard;
