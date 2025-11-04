import * as React from 'react';
import { Box } from '@mui/material';
import Typography from '@mui/material/Typography';
import da from '../assests/da.png';
import sun from '../assests/sun.png';
import Paper from '@mui/material/Paper';
function Five(){
    return(
<Box sx={{display:"flex",backgroundColor:"#fbefe5ff",justifyContent:"space-evenly",flexDirection:"row",paddingRight:"5%",paddingLeft:"5%",gap:"1rem",paddingBottom:"3%"}}>
    <Paper sx={{display:"flex",backgroundColor:"rgb(31, 26, 78)",borderRadius:"20px",color:"White",justifyContent:"space-evenly",flexDirection:"column",paddingRight:"-8%",paddingLeft:"2%",paddingTop:"2%",paddingBottom:"2%"}}>
<img src={da} alt="ico" style={{width:"30px",height:"30px"}}/>
<Typography sx={{fontFamily:"Montserrat",fontSize:"30px",fontWeight:"700"}}>
    User Experience & Interface Design
</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"18px",fontWeight:"300",width:"90%"}}>
    Shaping seamless and captivating user journeys, from initial sketches to refined visuals. 
</Typography>
    </Paper>
    <Paper sx={{display:"flex",backgroundColor:"rgb(189, 80, 158)",borderRadius:"20px",color:"White",justifyContent:"space-evenly",flexDirection:"column",paddingRight:"-8%",paddingLeft:"2%",paddingTop:"2%",paddingBottom:"2%"}}>
<img src={sun} alt="ico" style={{width:"30px",height:"30px"}}/>
<Typography sx={{fontFamily:"Montserrat",fontSize:"30px",fontWeight:"700"}}>
Global Research & Product Advice</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"18px",fontWeight:"300",width:"90%"}}>
Delivering global insights to shape your product's strategic direction and choices.</Typography>
    </Paper>

    
</Box>
    )
}
export default Five;