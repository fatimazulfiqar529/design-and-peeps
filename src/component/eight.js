import * as React from 'react';
import { Box, Paper } from '@mui/material';
import Typography from '@mui/material/Typography';
import star from '../assests/star.png';
import sun from '../assests/da.png';
function Eight(){
    return(
<Box sx={{display:"flex",backgroundColor:"#fbefe5ff",justifyContent:"space-evenly",flexDirection:"row",paddingRight:"5%",paddingLeft:"5%",gap:"1rem",paddingBottom:"3%"}}>
   <Paper sx={{display:"flex",color:"rgb(31, 26, 78)",borderRadius:"20px",width:"50%",backgroundColor:"#fbefe5ff",justifyContent:"space-evenly",flexDirection:"column",paddingRight:"-8%",paddingLeft:"2%",paddingTop:"2%",paddingBottom:"2%"}}>
<img src={star} alt="ico" style={{width:"30px",height:"30px"}}/>
<Typography sx={{fontFamily:"Montserrat",fontSize:"30px",fontWeight:"700"}}>
Webflow Design and Build</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"18px",fontWeight:"300",width:"90%"}}>
Creating attractive websites and landing pages using Webflow to clearly showcase your brand and products for effective marketing communication.
</Typography>
    </Paper> 
    <Paper sx={{display:"flex",backgroundColor:"rgb(31, 26, 78)",width:"50%",borderRadius:"20px",color:"White",justifyContent:"space-evenly",flexDirection:"column",paddingRight:"-8%",paddingLeft:"2%",paddingTop:"2%",paddingBottom:"2%"}}>
<img src={sun} alt="ico" style={{width:"30px",height:"30px"}}/>
<Typography sx={{fontFamily:"Montserrat",fontSize:"30px",fontWeight:"700"}}>
Prototyping & Design Systems</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"18px",fontWeight:"300",width:"90%"}}>
Transforming concepts into tangible prototypes and crafting cohesive design systems for uniformity and streamlined operations.</Typography>
    </Paper>


   
    
</Box>
    )
}
export default Eight;