import React, { useContext, useEffect, useState } from 'react'
import { PostContext } from '../../shared/PostContext';
import { FirebaseContext } from '../../shared/FirebaseContext';
import { collection, getDocs, query, where } from 'firebase/firestore';

const View = () => {

    const [userDetails, setUserDetails]=useState(null);
    const [loading, setLoading] = useState(true);
    const { postDetails } = useContext(PostContext);
    const { db } = useContext(FirebaseContext);

    useEffect(()=>{
        const fetchData= async()=>{
            if(postDetails && postDetails.userId){
                const {userId} = postDetails;

                try{
                    const userQuery = query(collection(db,"users"),where('uid','==',userId));
                    const querySnapshot = await getDocs(userQuery);

                    if(querySnapshot.empty){
                        console.log('No matching user found.');
                        setUserDetails(null);
                    }else{
                        querySnapshot.forEach((doc)=>{
                            setUserDetails(doc.data());
                        });
                    }
                }catch(error){
                    console.error('Error fetching user details:', error);
                }
            }
            setLoading(false);
        }
        fetchData();
    },[postDetails,db]);

    console.log('CreatedAt:', postDetails?.createdAt);

    if (loading) {
        return (
            <div className="text-center text-2xl font-bold text-[#002f34] p-5">
                Loading...
            </div>
        );
    }

    // Format date function
    const formatDate = (timestamp) => {
        if (!timestamp) return "Date not available";
        const date = new Date(timestamp.seconds * 1000);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };

    const formattedDate = formatDate(postDetails?.createdAt);

    return (
        <div className="pt-16 px-4 md:px-6 lg:px-8 flex flex-col lg:flex-row justify-center items-start gap-6 max-w-7xl mx-auto">
            {/* Image Section */}
            <div className="w-full lg:w-[70%] p-4 shadow-lg rounded-lg overflow-hidden bg-white">
                <img 
                    src={postDetails?.imageUrl} 
                    alt={postDetails?.name || "Product"} 
                    className="w-full h-64 sm:h-96 md:h-[500px] lg:h-[680px] object-cover rounded-lg"
                />
            </div>

            {/* Right Section */}
            <div className="w-full lg:w-[30%] flex flex-col gap-5 lg:mt-12">
                {/* Product Details */}
                <div className="border border-gray-300 p-5 rounded-md bg-gray-50 shadow-md">
                    <p className="font-bold mb-2 text-green-600 text-3xl sm:text-4xl">
                        &#x20B9; {postDetails?.price}
                    </p>
                    <span className="text-xl sm:text-2xl font-semibold text-gray-800 block mb-2">
                        {postDetails?.name}
                    </span>
                    <p className="text-gray-600 mb-2">
                        {postDetails?.category}
                    </p>
                    <span className="text-gray-500 italic text-sm">
                        {formattedDate}
                    </span>
                </div>

                {/* Contact Details */}
                <div className="border border-gray-300 p-5 rounded-md bg-gray-50 shadow-md">
                    <p className="text-lg sm:text-xl font-bold text-[#002f34] mb-3">
                        Seller details
                    </p>
                    <p className="text-gray-800 mb-2">
                        {userDetails?.email || "Email not available"}
                    </p>
                    <p className="text-gray-800">
                        {userDetails?.phone || "Phone number not available"}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default View