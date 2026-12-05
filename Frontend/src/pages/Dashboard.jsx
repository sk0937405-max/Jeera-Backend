
import {useSelector} from "react-redux"
import OwnerDashboard from "../Dashboard/OwnerDashboard"
import AdminDashboard from "../Dashboard/AdimnDashboard"
const Dashboard = () => {
  const user = useSelector(store => store.user)
  // console.log(user)
  // return user.role == "owner"?<OwnerDashboard /> : <h1>DEMO</h1>

  if(user.role == "owner"){
    return <OwnerDashboard />
  }
  if(user.role == "admin"){
    return <AdminDashboard />
  }
}

export default Dashboard