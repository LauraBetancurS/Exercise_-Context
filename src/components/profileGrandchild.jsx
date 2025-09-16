import { useContext } from "react";
import { UserContext } from "../Contexts/UserContext";

function ProfileGrandchild() {
  const { name } = useContext(UserContext);
  return (
    <p>
      I'm the ProfileGrandChild of Profile, that means I'm the child of
      ProfileChild {name}
    </p>
  );
}

export default ProfileGrandchild;
