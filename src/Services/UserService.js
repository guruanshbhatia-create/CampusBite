import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth"
import { auth,db } from "../Firebase/FirebaseConfig"
import UserModel from "../Model/UserModel"
import { doc, setDoc, getDoc, getDocs, deleteDoc, updateDoc, query, where } from "firebase/firestore"
import AuthService from "./AuthService"
import { collection } from "firebase/firestore"

class UserService {

          async generateVendorId() {

    const querySnapshot = await getDocs(
        query(collection(db, "users"), where("userType", "==", 3))
    );

    let maxId = 0;

    querySnapshot.forEach((doc) => {
        const data = doc.data();

        if (data.vendorId) {
            const number = parseInt(data.vendorId.replace("VEN", ""));

            if (number > maxId) {
                maxId = number;
            }
        }
    });

    maxId++;

    return "VEN" + String(maxId).padStart(3, "0");
}


    async register(payload) {
        const userRegister = await createUserWithEmailAndPassword(auth, payload.email, payload.password)

        let newUser = new UserModel()

        newUser.name = payload.name;
        newUser.email = payload.email;
        newUser.contact = payload.contact;
        newUser.address = payload.address;
        newUser.userType = payload.userType;
        newUser.image = payload.image;
        newUser.id = userRegister.user.uid

        if (payload.userType == 3) {
            newUser.vendorId = await this.generateVendorId();
        }

        AuthService.setData({ ...newUser })
        console.log("pay", payload);

        await setDoc(doc(db, "users", userRegister.user.uid), { ...newUser })

        console.log("User register data: ", userRegister.user)
    }




    async login(data) {
        const authRes = await signInWithEmailAndPassword(auth, data.email, data.password)

        const docRef = doc(db, "users", authRes.user.uid);
        const docSnap = await getDoc(docRef);
        const userData = docSnap.data()
        if (docSnap.exists()) {
            let authData = {
                id: authRes.user.uid,
                name: userData.name,
                email: userData.email,
                token: authRes.user.accessToken,
                userType: userData.userType,
                vendorId: userData.vendorId || ""
            }
            await AuthService.setData(authData)
            return authData;
        } else {
            throw new Error("User not found")
        }
    }



    async deleteItem(id) {

        const docRef = doc(db, "users", id)

        await deleteDoc(docRef)
    }



    async all() {
        const querySnapshot = await getDocs(query(collection(db, "users"), where("userType", "==", 4)));
        let Users = []
        querySnapshot.forEach((doc) => {
            Users.push({ id: doc.id, ...doc.data() })

        });
        return Users
    }


    
    async Alll() {
        const querySnapshot = await getDocs(query(collection(db, "users"), where("vendorId", "!=", 0)));
        let Users = []
        querySnapshot.forEach((doc) => {
            Users.push({ id: doc.id, ...doc.data() })

        });
        return Users
    }



    async All() {
        const querySnapshot = await getDocs(query(collection(db, "users"), where("userType", "!=", 1)));
        let Users = []
        querySnapshot.forEach((doc) => {
            Users.push({ id: doc.id, ...doc.data() })

        });
        return Users
    }
}
export default new UserService