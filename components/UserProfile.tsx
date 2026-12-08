import { getProfileData } from "@/lib/data";
import motion from "motion/react-client";

export function UserProfile(){
  const user = getProfileData();
  return(
    <motion.div>
      <p>{user.name}</p>
      <p>{user.talent_description}</p>
      
    </motion.div>
  )
}