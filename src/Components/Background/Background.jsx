import React from "react";
import List from '../List/List.jsx'

  const Background =() =>{
    return(
        <>
        <div className="background-color">
            <div className="backgound-image">
                <img className="image" src="./asset/images/bg-desktop-dark.jpg"
                 alt="top-background" />
                 <h1 className="todo">TO DO</h1>
            </div>

            <div>
                <List/>
            </div>
        </div>
        </>
    )

}

export default Background;