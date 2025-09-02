import React, { useState } from 'react';
import Button from './Button';

export default function AddFriendForm({ onAddFriend, onCancel }) {
  const [name, setName] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("https://i.pravatar.cc/48");

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Create a preview URL for the selected image
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!name) return;

    const id = crypto.randomUUID();
    const newFriend = {
      id,
      name,
      image: imagePreview, // Use the preview image (either uploaded or default)
      balance: 0,
    };

    onAddFriend(newFriend);

    setName("");
    setImageFile(null);
    setImagePreview("https://i.pravatar.cc/48");
  }

  return (
    <form className="add-friend-form" onSubmit={handleSubmit}>
      <h3>👫 Add a Friend</h3>
      
      <div className="form-group">
        <label>👤 Friend name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter friend's name"
        />
      </div>

      <div className="form-group">
        <label>🖼️ Profile Picture</label>
        <div className="image-upload-container">
          <div className="image-preview">
            <img 
              src={imagePreview} 
              alt="Preview" 
              className="preview-avatar"
            />
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="file-input"
            id="image-upload"
          />
          <label htmlFor="image-upload" className="file-input-label">
            {imageFile ? "Change Image" : "Upload Image"}
          </label>
        </div>
      </div>

      <div className="form-actions">
        <Button>Add</Button>
        <Button type="button" onClick={onCancel} className="btn-delete">
          Cancel
        </Button>
      </div>
    </form>
  );
}
