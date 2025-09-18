import React from "react";

const user = {
    name: 'Dineo Makofane',
    imageUrl: 'https://media.istockphoto.com/id/1333647263/photo/cheerful-african-teenage-girl-coming-in-her-house.jpg?b=1&s=612x612&w=0&k=20&c=ZHHt3SHJ8Rj68ARQTEbJXOhWq6IxP4x-TKuaOKAtiVQ=',
    imageSize: 210,
  };
  
  export default function Profile() {
    return (
      <>
        <h1>{user.name}</h1>
        <img
          className="avatar"
          src={user.imageUrl}
          alt={'Photo of ' + user.name}
          style={{
            borderRadius: '100px',
            width: user.imageSize,
            height: user.imageSize,
          }}
        />
      </>
    );
  }
  