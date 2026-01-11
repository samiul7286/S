
import React, { useState } from 'react';
import { User, LogOut, Trash2, Camera, ShieldCheck, Github } from 'lucide-react';
import { UserProfile } from '../types';
import { clearAllData, saveUserProfile } from '../services/storage';

interface ProfileProps {
  profile: UserProfile;
  setProfile: (p: UserProfile) => void;
}

const Profile: React.FC<ProfileProps> = ({ profile, setProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(profile.name);

  const handleSave = () => {
    const newProfile = { ...profile, name: tempName };
    setProfile(newProfile);
    saveUserProfile(newProfile);
    setIsEditing(false);
  };

  return (
    <div className="space-y-8 pb-24">
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-4 group">
          <div className="w-24 h-24 bg-gradient-to-tr from-indigo-500 to-violet-500 rounded-full flex items-center justify-center border-4 border-white shadow-lg overflow-hidden">
            {profile.avatar ? (
              <img src={profile.avatar} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <User className="w-12 h-12 text-white" />
            )}
          </div>
          <button className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-md border border-slate-100 hover:bg-slate-50 transition-colors">
            <Camera className="w-4 h-4 text-indigo-600" />
          </button>
        </div>

        {isEditing ? (
          <div className="flex items-center space-x-2">
            <input 
              type="text" 
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              className="bg-white border border-indigo-200 rounded-xl px-3 py-1.5 text-center font-bold focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              autoFocus
            />
            <button 
                onClick={handleSave}
                className="bg-indigo-600 text-white p-1.5 rounded-lg text-sm"
            >Save</button>
          </div>
        ) : (
          <div className="group cursor-pointer" onClick={() => setIsEditing(true)}>
             <h2 className="text-2xl font-bold text-slate-800">{profile.name}</h2>
             <p className="text-xs text-indigo-500 font-semibold mt-0.5">Edit Profile Name</p>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-400 ml-1 uppercase tracking-wider">Settings</h3>
        
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
           <div className="flex items-center justify-between p-4 border-b border-slate-50">
             <div className="flex items-center space-x-3 text-slate-700">
               <div className="bg-slate-50 p-2 rounded-xl"><ShieldCheck className="w-5 h-5 text-indigo-500" /></div>
               <span className="font-semibold">Privacy Policy</span>
             </div>
             <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
           </div>
           
           <div className="flex items-center justify-between p-4 border-b border-slate-50">
             <div className="flex items-center space-x-3 text-slate-700">
               <div className="bg-slate-50 p-2 rounded-xl"><Github className="w-5 h-5 text-slate-500" /></div>
               <span className="font-semibold">Version</span>
             </div>
             <span className="text-slate-400 font-bold text-xs">v1.0.4 - Canary</span>
           </div>

           <button 
             onClick={() => {
                if(confirm("Are you sure you want to clear all data? This cannot be undone.")) {
                    clearAllData();
                }
             }}
             className="w-full flex items-center space-x-3 p-4 text-rose-600 hover:bg-rose-50 transition-colors"
           >
             <div className="bg-rose-50 p-2 rounded-xl"><Trash2 className="w-5 h-5 text-rose-500" /></div>
             <span className="font-bold">Reset All Data</span>
           </button>
        </div>
      </div>

      <div className="p-6 bg-slate-100 rounded-3xl text-center">
        <p className="text-xs text-slate-500 leading-relaxed font-medium">
          FinanceFlow is a local-only private application. Your data never leaves your device except when interacting with Gemini for insights.
        </p>
      </div>
    </div>
  );
};

export default Profile;
