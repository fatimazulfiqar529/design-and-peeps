import * as React from 'react';
import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import logo from '../assests/logo.png';
function First(){
    return(
<AppBar sx={{backgroundColor:"#fbefe5ff",color:"rgb(31, 26, 78)",fontFamily:"inter",boxShadow:"none",padding:"1%"}}>
    <Toolbar sx={{display:"flex",flexDirection:"row",justifyContent:"space-between"}}>
        <Box  sx={{display:"flex",flexDirection:"column",justifyContent:"flex-start",paddingLeft:"3%"}}>
        <Box sx={{display:"flex",flexDirection:"row",justifyContent:"flex-start",paddingLeft:"3%"}}>
<img src={logo} alt="logo" style={{width:"50px",height:"50px",borderRadius:'50%'}}/>
<Typography sx={{fontSize:"19px",fontWeight:"400",marginTop:"4%",fontFamily:"Poppins"}}>design peeps</Typography>
        </Box>
        <Typography sx={{fontSize:"14px",fontWeight:"400",marginTop:"4%",fontFamily:"inter"}}>Award Winning Product Design Agency</Typography>
        </Box>
                <Box sx={{display:"flex",flexDirection:"row",justifyContent:"flex-start",gap:"2rem",paddingRight:"3%",color:"rgb(31, 26, 78)"}}>
<Typography component="a" href="https://www.designpeeps.net/" sx={{fontSize:"19px",fontWeight:"400",textDecoration:"underline",textUnderlineOffset:"9px",marginTop:"4%",fontFamily:"inter",color:"rgb(31, 26, 78)"}}>
    Home</Typography>
<Typography component="a" href="https://www.designpeeps.net/work" sx={{fontSize:"19px",fontWeight:"400",textDecoration:"none",color:"rgb(31, 26, 78)",marginTop:"4%",fontFamily:"inter","&:hover":{textDecoration:"underline",textUnderlineOffset:"9px"}}}>
    Work</Typography>
    <Typography component="a" href="https://www.designpeeps.net/pricing" sx={{fontSize:"19px",fontWeight:"400",color:"rgb(31, 26, 78)",textDecoration:"none",marginTop:"4%",fontFamily:"inter","&:hover":{textDecoration:"underline",textUnderlineOffset:"9px"}}}>
    Pricing</Typography>
    <Typography component="a" href="https://www.designpeeps.net/services" sx={{fontSize:"19px",fontWeight:"400",color:"rgb(31, 26, 78)",textDecoration:"none",marginTop:"4%",fontFamily:"inter","&:hover":{textDecoration:"underline",textUnderlineOffset:"9px"}}}>
    Services</Typography>
    <Typography component="a" href="https://www.designpeeps.net/blog"  sx={{fontSize:"19px",color:"rgb(31, 26, 78)",fontWeight:"400",textDecoration:"none",marginTop:"4%",fontFamily:"inter","&:hover":{textDecoration:"underline",textUnderlineOffset:"9px"}}}>
    Blog</Typography>
    <Typography component="a" href="https://www.designpeeps.net/contact-us" sx={{fontSize:"19px",color:"rgb(31, 26, 78)",textDecoration:"none",fontWeight:"400",marginTop:"4%",fontFamily:"inter","&:hover":{textDecoration:"underline",textUnderlineOffset:"9px"}}}>
    Contact Us</Typography>
</Box>
    </Toolbar>
</AppBar>
    )
}
export default First;