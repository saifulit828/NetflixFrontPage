import UserGet from "./UerGet"
import UserProvider from "./UserProvider"
import './input.css';
const UserApp = () => {
    return (
         <UserProvider>
              <UserGet/>
         </UserProvider>
    )
}
export default UserApp;