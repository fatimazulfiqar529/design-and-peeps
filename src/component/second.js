import * as React from 'react';
import { Box, Button } from '@mui/material';
import Typography from '@mui/material/Typography';
import image from '../assests/new.png';
function Second(){
    return(
        <Box sx={{paddingTop:"7%",backgroundColor:"#fbefe5ff",display:"flex",justifyContent:"space-evenly",flexDirection:"row",paddingBottom:"7.5%"}}>
            <Box  sx={{paddingLeft:"6%",marginTop:"5%",display:"flex",justifyContent:"space-evenly",flexDirection:"column",}}>
<Typography sx={{fontFamily:"Montserrat",fontSize:"45px",fontWeight:"800",width:"70%",color:"rgb(31, 26, 78)",}}>
    We design digital products and brands that drive business results
</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"20px",fontWeight:"300",width:"70%",color:"rgb(31, 26, 78)",}}>
    We help teams turn ideas into brands and products that people use, love, and pay for. Crafted with business impact in mind and users at heart.
</Typography>
<Button sx={{backgroundColor:"white",marginTop:"4%",color:"rgb(189, 80, 158)",fontFamily:"inter",fontSize:"20px",fontWeight:"600",borderRadius:"20px",width:"33%",  boxShadow: '0 12px 4px rgba(58, 163, 233, 0.1)',paddingTop:'0.5%',paddingBottom:"0.5%",paddingLeft:"1%",paddingRight:"1%"}}>
    Request Free Audit
</Button>
            </Box>
            <img src={image} alt="icon" style={{paddingTop:"8%",width:"600px",height:"500px",paddingRight:"6%",backgroundColor:"#fbefe5ff"}}/>
        </Box>
    )
}
export default Second;