import * as React from 'react';
import Box from '@mui/material/Box';
import { Typography,Paper } from '@mui/material';
import dav from '../assests/dav.png';
import sun from '../assests/sun.png';
import star from '../assests/star.png';
function Eleven(){
    return(
        <Box sx={{backgroundColor:"rgb(31, 26, 78)",padding:"5%",color:"white"}}>
    <Typography sx={{fontFamily:"Montserrat",fontSize:"37px",fontWeight:"700",width:"70%",color:"white",}}>
    Who's on the winning side with us?
</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"20px",fontWeight:"300",width:"97%",color:"white",marginTop:"1.3%"}}>
    Discover the benefits of partnering with us – join the winning side where success is a team effort! Your victory journey begins here!
</Typography>
<Box sx={{display:"flex",justifyContent:"space-evenly",flexDirection:"row",gap:"2rem",marginTop:"5%"}}>
        
         <Paper sx={{display:"flex",color:"rgb(31, 26, 78)",boxShadow: '0 20px 20px rgba(135, 83, 120, 1)',width:"33.33%",gap:"16px",borderRadius:"20px",backgroundColor:"#fbefe5ff",justifyContent:"space-evenly",flexDirection:"column",paddingRight:"-8%",paddingLeft:"2%",paddingTop:"2%",paddingBottom:"2%"}}>
<img src={star} alt="ico" style={{width:"20px",height:"20px"}}/>
<Typography sx={{fontFamily:"Montserrat",fontSize:"25px",fontWeight:"700"}}>
Agencies</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"16px",fontWeight:"500",width:"90%",color:"rgb(119, 119, 119)"}}>
Need help with design overload? Get top-notch designs done for a great price without hiring more people. We've got you covered!</Typography>
    </Paper>

    <Paper sx={{display:"flex",backgroundColor:"rgb(189, 80, 158)",boxShadow: '0 20px 20px rgba(135, 83, 120, 1)',width:"33.33%",gap:"16px",borderRadius:"20px",color:"White",justifyContent:"space-evenly",flexDirection:"column",paddingRight:"-8%",paddingLeft:"2%",paddingTop:"2%",paddingBottom:"2%"}}>
<img src={sun} alt="ico" style={{width:"20px",height:"20px"}}/>
<Typography sx={{fontFamily:"Montserrat",fontSize:"25px",fontWeight:"700",color:"white"}}>
Startups</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"16px",fontWeight:"500",width:"90%",color:"rgba(255, 255, 255, 1)"}}>
Stuck with a great idea? We turn dreams into reality! From brand new inventions to revamping what you already have, we'll make it shine.
</Typography>
    </Paper>
    <Paper sx={{display:"flex",color:"rgb(31, 26, 78)",gap:"16px",boxShadow: '0 20px 20px rgba(135, 83, 120, 1)',width:"33.33%",borderRadius:"20px",backgroundColor:"#fbefe5ff",justifyContent:"space-evenly",flexDirection:"column",paddingRight:"-8%",paddingLeft:"2%",paddingTop:"2%",paddingBottom:"2%"}}>
<img src={dav} alt="ico" style={{width:"20px",height:"20px"}}/>
<Typography sx={{fontFamily:"Montserrat",fontSize:"25px",fontWeight:"700"}}>
Failing Products?</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"16px",fontWeight:"500",width:"90%",color:"rgb(119,119,119)"}}>
Design dragging you down? Not getting the results you want? We can help you get started or improve your existing design – let's make it work!</Typography>
    </Paper>
    
</Box>
        </Box>
    )
}
export default Eleven;