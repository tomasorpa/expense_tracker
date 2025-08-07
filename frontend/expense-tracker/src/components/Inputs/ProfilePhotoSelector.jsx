import React, { useRef, useState } from "react";
import axios from "axios";
import { LuUpload, LuUser, LuTrash } from "react-icons/lu";
import { API_PATHS } from "../../utils";
import axiosInstance from "../../utils/axiosInstance";

export const ProfilePhotoSelector = ({ imageUrl, setImageUrl }) => {
  const inputRef = useRef(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [uploading, setUploading] = useState(false);

  const uploadImageToCloudinary = async (file) => {
    try {
      const { data } = await axiosInstance.get(API_PATHS.IMAGE.GET_SIGNATURE);

      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", "218884482867276");
      formData.append("timestamp", data.timestamp);
      formData.append("signature", data.signature);
      const uploadRes = await axios.post(
        "https://api.cloudinary.com/v1_1/de6w3xtrg/image/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      return uploadRes.data.secure_url;
    } catch (error) {
      console.error("Upload failed", error);
      throw error;
    }
  };

  const handleSelectImage = async ({ target }) => {
    const file = target.files[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
      setUploading(true);
      try {
        const url = await uploadImageToCloudinary(file);
        setImageUrl(url);
      } catch (err) {
        alert("Error uploading image");
      }
      setUploading(false);
    }
  };

  const handleRemoveImage = () => {
    setImageUrl(null);
    setPreviewImage(null);
  };

  const onChooseFile = () => {
    inputRef.current.click();
  };

  return (
    <div className="flex justify-center">
      <input
        type="file"
        accept="image/*"
        onChange={handleSelectImage}
        ref={inputRef}
        className="hidden"
      />
      {!imageUrl ? (
        <div className="w-20 h-20 bg-blue-100 rounded-full flex justify-center relative items-center">
          <LuUser className="text-primary absolute text-4xl" />
          <button
            type="button"
            className="absolute flex items-center justify-center bg-primary text-white w-8 h-8 rounded-full -bottom-1 -right-1 cursor-pointer"
            onClick={onChooseFile}
          >
            <LuUpload />
          </button>
        </div>
      ) : (
        <div className="relative">
          <img
            src={imageUrl}
            alt="User image"
            className="w-20 h-20 object-cover rounded-full"
          />
          <button
            type="button"
            className="absolute flex items-center justify-center bg-red-500 text-white w-8 h-8 rounded-full -bottom-1 -right-1 cursor-pointer"
            onClick={handleRemoveImage}
          >
            <LuTrash />
          </button>
        </div>
      )}
      {uploading && <p>Uploading...</p>}
    </div>
  );
};
