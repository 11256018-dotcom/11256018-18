import React, { useState } from 'react';
import './App.css';
import * as ImagePicker from 'expo-image-picker';

export default function ImagePickerScreen() {
  // 宣告一個 state 來儲存圖片的 URI，初始值為 null
  const [imageUri, setImageUri] = useState(null);

  // 處理選取圖片的非同步函式
  const pickImage = async () => {
    // 呼叫 ImagePicker 開啟相簿
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images, // 只允許選擇圖片
      allowsEditing: true, // 允許使用者裁剪圖片
      aspect: [4, 3],      // 裁剪的比例
      quality: 1,          // 圖片品質 (0 到 1)
    });

    // 如果使用者沒有取消選取，就將圖片的 uri 存入 state
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  return (
    <div className="container">
      <button className="pickButton" onClick={pickImage}>
        選取圖片
      </button>

      {/* 如果 imageUri 有值，才顯示 Image 元件 */}
      {imageUri ? (
        <img src={imageUri} alt="selected" className="image" />
      ) : (
        <p className="placeholderText">尚未選取圖片</p>
      )}
    </div>
  );
}