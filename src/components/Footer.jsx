import { useContext } from "react";
import { UserContext } from "../Contexts/UserContext";

function Footer() {
  const { name } = useContext(UserContext);
  return <h2>You're on the Footer, {name} 👋</h2>;
}

export default Footer;
