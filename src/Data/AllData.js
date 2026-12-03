import React, { createContext, useEffect, useState } from 'react'
import axios from 'axios';

const apiValue = createContext();


function AllData({ children }) {

    const [text, setText] = useState([]);

    // settext بتجيب ال api ويتخزنه في ال text 

    useEffect(() => {
        axios.get("https://dummyjson.com/products/")
            .then((result) => {
                setText(result.data.products);
                // .data ديه عشان كلمه بتتسجل فيها اللي الاكسيوس بتجيب فيها البيانات 
            })
        // عشان اجيب ال api 
    }, []);

    return (


        <apiValue.Provider value={text}>

            {children}
            {/* ديه عشان اخلي الصفخ=حات متشفه لبعض وتبعت لبعض  */}

        </apiValue.Provider>
        // ده عشان اخلي الصفحات كلها مشتاف فيها ال api 



    )
}

export { AllData, apiValue };