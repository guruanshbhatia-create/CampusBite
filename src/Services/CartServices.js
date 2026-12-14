import { addDoc, collection, doc, deleteDoc, getDocs, updateDoc, getDoc, query, where } from "firebase/firestore"
import { db } from "../Firebase/FirebaseConfig"
import AuthService from "./AuthService"
class CartServices {
    async add(data) {
        const uid = AuthService.getUid()
        try {
            const docRef = await addDoc(collection(db, "Cart"), data)
            return true;
        } catch (error) {
            return false
            console.log(error);
        }
    }

    async IsExist(uid, proId) {
        const querySnapshot = await getDocs(query(collection(db, "Cart"), where("userId", "==", uid), where("menuId", "==", proId)));
        let Cart = []
        querySnapshot.forEach((doc) => {
            Cart.push({ id: doc.id, ...doc.data() })
        });
        return Cart
    }

    async all(id) {
        const querySnapshot = await getDocs(query(collection(db, "Cart"),where("userId", "==", id)))
        let Cart = []
        querySnapshot.forEach((doc) => {
            Cart.push({ id: doc.id, ...doc.data() })
        });
        return Cart
    }

    async deleteItem(id) {
        console.log(id);

        const docRef = doc(db, "Cart", id)
        await deleteDoc(docRef)
    }

    async single(id) {
        const docRef = doc(db, "Cart", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() }
        } else {
            console.log("No such document!");
            return false;
        }
    }

    async update(payload, id) {
        try {
            const categoryRef = doc(db, "Cart", id);
             await updateDoc(categoryRef, payload);
             return true
        } catch (error) {
            console.log(error);
            return false
        }
    }
}
export default new CartServices;