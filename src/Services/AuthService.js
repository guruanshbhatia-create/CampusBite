import { signOut } from "firebase/auth";
import { auth } from "../Firebase/FirebaseConfig";
class AuthService{
    async setData(data){
        localStorage.setItem("id", data.id);
        localStorage.setItem("name", data.name);
        localStorage.setItem("email", data.email);
        localStorage.setItem("token", data.token);
        localStorage.setItem("userType", data.userType);
        localStorage.setItem("vendorId", data.vendorId || "")
    }
    
    getEmail(){
        return localStorage.getItem("email")
    }
    getName(){
        return localStorage.getItem("name")
    }

    getUserType(){
         return localStorage.getItem("userType")
    }
    getUid(){
         return localStorage.getItem("id")
    }
    getVendorId(){
        return localStorage.getItem("vendorId")
    }

    async logout(){
        localStorage.clear()
        sessionStorage.clear()
       await signOut(auth)
    }
}
export default new AuthService;