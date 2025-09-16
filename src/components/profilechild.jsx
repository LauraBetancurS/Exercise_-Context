import { useContext } from "react";
import { UserContext } from "../Contexts/UserContext";
import ProfileGrandchild from "./ProfileGrandchild";

function ProfileChild() {
  const { name } = useContext(UserContext);
  return (
    <div>
      <p>I'm the ProfileChild of the Profile of {name}</p>
      <ProfileGrandchild />
    </div>
  );
}

export default ProfileChild;
