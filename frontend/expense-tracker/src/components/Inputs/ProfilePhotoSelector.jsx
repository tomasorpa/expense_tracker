import React, { useRef, useState } from "react";
import { LuUpload, LuUser, LuTrash } from "react-icons/lu";
export const ProfilePhotoSelector = ({ image, setImage }) => {
  const inputRef = useRef(null);
  const [previewImage, setPreviewImage] = useState(null);

  const handleSelectImage = ({ target }) => {
    ({ target });
    const file = target.files[0];
    if (file) {
      setImage(file);
      const preview = URL.createObjectURL(file);
      setPreviewImage(preview);
    }
    file;
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreviewImage(null);
  };
  const onChooseFile = () => {
    inputRef.current.click();
  };

  return (
    <div className="flex justify-center ">
      <input
        type="file"
        accept="image/*"
        onChange={handleSelectImage}
        ref={inputRef}
        className="hidden"
      />
      {!image ? (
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
            src={previewImage}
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
    </div>
  );
};
