import * as React from 'react';
import { Box } from '@mui/material';
import Typography from '@mui/material/Typography';
import da from '../assests/da.png';
import dav from '../assests/dav.png';
import star from '../assests/star.png';
import Paper from '@mui/material/Paper';
function Six(){
    return(
<Box sx={{display:"flex",backgroundColor:"#fbefe5ff",justifyContent:"space-evenly",flexDirection:"row",paddingRight:"5%",paddingLeft:"5%",gap:"1rem",paddingBottom:"3%"}}>
    <Paper sx={{display:"flex",color:"rgb(31, 26, 78)",borderRadius:"20px",backgroundColor:"#fbefe5ff",justifyContent:"space-evenly",flexDirection:"column",paddingRight:"-8%",paddingLeft:"2%",paddingTop:"2%",paddingBottom:"2%"}}>
<img src={dav} alt="ico" style={{width:"30px",height:"30px"}}/>
<Typography sx={{fontFamily:"Montserrat",fontSize:"30px",fontWeight:"700"}}>
Branding & Identity</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"18px",fontWeight:"300",width:"90%"}}>
Crafting strong brand images that connect with your desired audience and reflect your company's principles.</Typography>
    </Paper>
    <Paper sx={{display:"flex",backgroundColor:"rgb(31,26,78)",borderRadius:"20px",color:"White",justifyContent:"space-evenly",flexDirection:"column",paddingRight:"-8%",paddingLeft:"2%",paddingTop:"2%",paddingBottom:"2%"}}>
<img src={da} alt="ico" style={{width:"30px",height:"30px"}}/>
<Typography sx={{fontFamily:"Montserrat",fontSize:"30px",fontWeight:"700"}}>
Consultancy</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"18px",fontWeight:"300",width:"90%"}}>
Cultivating your emerging designers with educational experiences and objective planning to accelerate their development.</Typography>
    </Paper>
    <Paper sx={{display:"flex",color:"rgb(31, 26, 78)",borderRadius:"20px",backgroundColor:"#fbefe5ff",justifyContent:"space-evenly",flexDirection:"column",paddingRight:"-8%",paddingLeft:"2%",paddingTop:"2%",paddingBottom:"2%"}}>
<img src={star} alt="ico" style={{width:"30px",height:"30px"}}/>
<Typography sx={{fontFamily:"Montserrat",fontSize:"30px",fontWeight:"700"}}>
Growth strategies</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"18px",fontWeight:"300",width:"90%"}}>
Accelerating growth by diving deep into user behaviors, optimizing through A/B tests, and advancing feature sets.
</Typography>
    </Paper>
    
</Box>
    )
}
export default Six;