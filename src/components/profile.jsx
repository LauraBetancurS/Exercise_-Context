import { useContext } from "react";
import { UserContext } from "../Contexts/UserContext";
import ProfileChild from "./ProfileChild";

function Profile() {
  const { name } = useContext(UserContext);
  return (
    <section>
      <p>Profile of {name}</p>
      <ProfileChild />
    </section>
  );
}

export default Profile;
