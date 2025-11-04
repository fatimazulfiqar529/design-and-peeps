import * as React from 'react';
import { Box, Paper } from '@mui/material';
import Typography from '@mui/material/Typography';
import star from '../assests/star.png';
import sun from '../assests/sun.png';
function Seven(){
    return(
<Box sx={{display:"flex",backgroundColor:"#fbefe5ff",justifyContent:"space-evenly",flexDirection:"row",paddingRight:"5%",paddingLeft:"5%",gap:"1rem",paddingBottom:"3%"}}>
  
    <Paper sx={{display:"flex",backgroundColor:"rgb(189, 80, 158)",width:"50%",borderRadius:"20px",color:"White",justifyContent:"space-evenly",flexDirection:"column",paddingRight:"-8%",paddingLeft:"2%",paddingTop:"2%",paddingBottom:"2%"}}>
<img src={sun} alt="ico" style={{width:"30px",height:"30px"}}/>
<Typography sx={{fontFamily:"Montserrat",fontSize:"30px",fontWeight:"700"}}>
User Testing</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"18px",fontWeight:"300",width:"90%"}}>
Deepen your user insights. Through user interviews and usability tests, we guide design choices to guarantee a user-focused product.
</Typography>
    </Paper>


    <Paper sx={{display:"flex",color:"rgb(31, 26, 78)",borderRadius:"20px",width:"50%",backgroundColor:"#fbefe5ff",justifyContent:"space-evenly",flexDirection:"column",paddingRight:"-8%",paddingLeft:"2%",paddingTop:"2%",paddingBottom:"2%"}}>
<img src={star} alt="ico" style={{width:"30px",height:"30px"}}/>
<Typography sx={{fontFamily:"Montserrat",fontSize:"30px",fontWeight:"700"}}>
Minimum Viable Product</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"18px",fontWeight:"300",width:"90%"}}>
Mapping out the path for your product's success by creating thoughtful plans that match your business objectives with what your users want throughout the product's life.</Typography>
    </Paper>
    
</Box>
    )
}
export default Seven;