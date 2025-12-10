import React, { useState } from "react";

const Header = (props) => {
  const user = props.data;

  // const [username, setusername] = useState("");
  // if (!data) {
  //   setusername("shreyas");
  // } else {
  //   setusername(data.firstName);
  // }
  const logoutuser = () => {
    localStorage.setItem("loggedInUser", "");
    // window.location.reload();
    props.changeUser("");
  };
  console.log(props);
  return (
    <div className="flex items-end justify-between">
      <h1 className="text-2xl font-medium">
        Hello <br />
        <span className="text-3xl font-semibold">
          {user ? user.firstName : "Shreyas"} 👋
        </span>{" "}
      </h1>
      <button
        onClick={logoutuser}
        className="bg-red-600 text-lg font-medium text-white px-5 py-2 rounded-sm "
      >
        Log Out
      </button>
    </div>
  );
};

export default Header;
