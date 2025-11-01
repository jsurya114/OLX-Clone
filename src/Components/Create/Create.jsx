import React, { Fragment, useContext, useState } from 'react';
import Header from '../Header/Header.jsx';
import { AuthContext } from '../../shared/FirebaseContext.jsx';
import axios from "axios"; 
import { useNavigate } from "react-router-dom";
import { db } from '../../firebase/config.js';
import { addDoc, collection } from 'firebase/firestore';

const Create = () => {
    const { user } = useContext(AuthContext);
    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async () => {
        setLoading(true);
        try {
            if (!image) {
                alert("Please Select an Image to upload");
                setLoading(false);
                return;
            }

            // Upload Image to Cloudinary
            const formData = new FormData();
            formData.append("file", image);
            formData.append("upload_preset", "ml_default");
            formData.append("cloud_name", "dxhxcgmyz");
            
            const response = await axios.post(
                `https://api.cloudinary.com/v1_1/dxhxcgmyz/image/upload`,
                formData
            );

            const imageUrl = response.data.secure_url;
            console.log("Image uploaded successfully:", imageUrl);

            await addDoc(collection(db, "products"), {
                name,
                category,
                price,
                imageUrl,
                userId: user.uid,
                createdAt: new Date(),
            });

            alert("Product added successfully");
            navigate("/");

        } catch (error) {
            console.error("Error uploading image and saving product:", error);
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="flex flex-col items-center justify-center h-screen text-center p-5 bg-[#f9f9f9]">
                <h2 className="text-2xl md:text-3xl font-semibold text-[#333] mb-4">
                    You must be signed in to add a product.
                </h2>
                <a 
                    href="/login" 
                    className="text-base text-[#1d4ed8] underline hover:text-[#2563eb] transition-colors duration-300"
                >
                    Login Page
                </a>
            </div>
        );
    }

    return (   
        <Fragment>
            <Header/>
            <div className="border-2 border-black w-[90%] max-w-[500px] p-8 md:p-12 absolute top-[50%] md:top-[65%] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md bg-white shadow-lg">
                <label htmlFor="name" className="block mb-1 font-medium text-gray-700">Name</label>
                <input 
                    className="w-full border-2 border-gray-400 rounded-md outline-none mb-4 p-2 bg-transparent text-gray-900 focus:border-[#002f34]"
                    type="text" 
                    id="name"
                    value={name}
                    name="name"
                    onChange={(e) => setName(e.target.value)}
                />

                <label htmlFor="category" className="block mb-1 font-medium text-gray-700">Category</label>
                <input 
                    className="w-full border-2 border-gray-400 rounded-md outline-none mb-4 p-2 bg-transparent text-gray-900 focus:border-[#002f34]"
                    type="text" 
                    id="category"
                    value={category}
                    name="category"
                    onChange={(e) => setCategory(e.target.value)}
                />

                <label htmlFor="price" className="block mb-1 font-medium text-gray-700">Price</label>
                <input 
                    className="w-full border-2 border-gray-400 rounded-md outline-none mb-4 p-2 bg-transparent text-gray-900 focus:border-[#002f34]"
                    type="number" 
                    id="price"
                    value={price}
                    name="price"
                    onChange={(e) => setPrice(e.target.value)}
                />

                {image && (
                    <img
                        alt="Preview"
                        className="w-full max-w-[200px] h-[200px] object-cover my-4"
                        src={URL.createObjectURL(image)}
                    />
                )}

                <input 
                    type="file" 
                    onChange={(e) => setImage(e.target.files[0])}
                    className="my-4 block"
                />

                <button 
                    onClick={handleSubmit} 
                    className="mt-7 w-full h-12 bg-[#002f34] text-white font-black rounded hover:bg-white hover:text-[#002f34] hover:border-2 hover:border-[#002f34] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={loading}
                >
                    {loading ? "Uploading..." : "Upload and Submit"}
                </button>
            </div>
        </Fragment>
    );
};

export default Create;
