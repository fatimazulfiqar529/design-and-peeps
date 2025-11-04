import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import none from '../assests/none.png';
function Four(){
    return(
        <Box sx={{paddingTop:"10%",paddingBottom:"3%",display:"flex",paddingLeft:"20%",gap:"5rem",justifyContent:"space-evenly",flexDirection:"row",backgroundColor:"#fbefe5ff"}}>
<img src={none} alt="logo" style={{height:"400px",width:"400px"}}/>
<Box sx={{display:"flex",justifyContent:"center",flexDirection:"column"}}>
    <Typography sx={{fontFamily:"Montserrat",fontSize:"37px",fontWeight:"700",width:"70%",color:"rgb(31, 26, 78)",}}>
Services we Offer!</Typography>
<Typography sx={{fontFamily:"inter",fontSize:"20px",fontWeight:"300",width:"70%",color:"rgb(31, 26, 78)",}}>
    From pixels to prototypes, strategists to storytellers, we've got every creative crewmate on deck.
</Typography>
</Box>
        </Box>
    )
}
export default Four;