import * as React from 'react';
import { Box, Button } from '@mui/material';
function Nine(){
    return(
<Box sx={{display:"flex",backgroundColor:"#fbefe5ff",justifyContent:"space-evenly",flexDirection:"row",paddingRight:"5%",paddingLeft:"5%",gap:"1rem",paddingBottom:"3%"}}>
<Button component="a" href="https://www.designpeeps.net/contact-us" sx={{color:"white",marginTop:"1%",backgroundColor:"rgb(189, 80, 158)",fontFamily:"inter",fontSize:"20px",fontWeight:"600",borderRadius:"40px",width:"15%",  boxShadow: '0 12px 20px rgba(155, 28, 119, 1)',paddingTop:'0.5%',paddingBottom:"0.5%",paddingLeft:"1%",paddingRight:"1%"}}>
        Get a Quote?
       </Button>
        </Box>
    )
}
export default Nine;
