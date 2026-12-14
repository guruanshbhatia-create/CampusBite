import { db } from "../Firebase/FirebaseConfig";
import { collection,addDoc,getDocs, getDoc,doc,query,where, updateDoc} from "firebase/firestore";
import OrderModel from "../Model/OrderModel";
import AuthService from "./AuthService";
console.log("kk");
class OrderService {
    
    async add(data) {
        if (data.paymentId) {
            const existing = await getDocs(
                query(collection(db, "Orders"), where("razorpayPaymentId", "==", data.paymentId))
            );
            if (!existing.empty) {
                return existing.docs[0];
            }
        }

        let newOrderService = new OrderModel()
        newOrderService.name = data.name
        newOrderService.email = data.email
        newOrderService.token = data.token
        newOrderService.razorpayPaymentId = data.paymentId
        newOrderService.items = data.items || []
        newOrderService.totalAmount = Number(data.totalAmount || 0)
        newOrderService.paymentStatus = data.paymentStatus || "Paid"
        newOrderService.status = "Pending"
        newOrderService.userId = AuthService.getUid()
        newOrderService.Date = Date.now()
        newOrderService.createdAt = Date.now()
        const docRef = await addDoc(collection(db, "Orders"), { ...newOrderService });
        return docRef;
    }
    
    async all() {
        const snapshot = await getDocs(collection(db, "Orders"));

        const orders = [];

        snapshot.forEach((doc) => {
            orders.push({id: doc.id, ...doc.data()});});
        return orders;
    }

  async IsExist(uid) {
    console.log("holla");
    
    console.log("uidd", uid);
    
        const querySnapshot = await getDocs(query(collection(db, "Orders"), where("userId", "==", uid), ));
        let Orders = []
        querySnapshot.forEach((doc) => {
            Orders.push({ id: doc.id, ...doc.data() })
        });
        return Orders;
    }


     async update(payload, id) {
            const categoryRef = doc(db, "Orders", id);
            return await updateDoc(categoryRef, payload);
        }
}
export default new OrderService()