import * as React from 'react';
import Box from '@mui/material/Box';
import { Paper, Typography } from '@mui/material';
import first from '../assests/first.png';
import first1 from '../assests/first1.png';
import second from '../assests/second.png';
import second2 from '../assests/second2.png';
import third from '../assests/third.png';
import third3 from '../assests/third3.png';
import fourr from '../assests/fourr.png';
import four from '../assests/four4.png';
import fivee from '../assests/fivee.png';
import five1 from '../assests/five1.png';
import sixx from '../assests/sixx.png';
import six1 from '../assests/six1.png';
import seven from '../assests/sevenn.png';
import eightt from '../assests/eightt.png';
import eight1 from '../assests/eight1.png';
function Twelve(){
    return(
        <Box sx={{backgroundColor:"#fbefe5ff",padding:"5%",color:"rgb(31, 26, 78)"}}>
<Typography sx={{fontFamily:"Montserrat",fontSize:"30px",fontWeight:"700"}}>
    Achievements & Awards
</Typography>
 <Typography sx={{fontFamily:"inter",fontSize:"21px",fontWeight:"300",width:"97%",color:"rgb(31, 26, 78)",marginTop:"1%"}}>
    Awards are milestones, not the finish line. Each recognition whispers a story of dedication, collaboration, and user-centricity. Explore the journey behind the accolades.
</Typography>
    <Box sx={{display:"flex",flexDirection:"row",justifyContent:"space-evenly",marginRight:"3%",marginTop:"3%",marginLeft:"-5%"}}>
<Box sx={{display:"flex",flexDirection:"column",justifyContent:"space-evenly",marginTop:"1%",gap:"2rem"}}>
    <Paper sx={{display:"flex",flexDirection:"column",gap:"0.5rem",width:"90%",paddingTop:"3%",paddingBottom:"3%",paddingLeft:"8%",paddingRight:"3%",backgroundColor:"#fbefe5ff"}}>
<img src={first} alt="logo" style={{width:"190px",height:"170px",}}/>
<img src={first1} alt="logo" style={{width:"250px",height:"100px",marginLeft:"14%",marginTop:"-23%"}}/>
</Paper>
  <Paper sx={{display:"flex",flexDirection:"column",gap:"0.5rem",width:"90%",paddingTop:"3%",paddingBottom:"3%",paddingLeft:"8%",paddingRight:"3%",backgroundColor:"#fbefe5ff"}}>
<img src={fivee} alt="logo" style={{width:"300px",height:"300px",marginTop:"-65%",marginLeft:"5%"}}/>
<img src={five1} alt="logo" style={{width:"250px",height:"400px",marginLeft:"14%",marginTop:"-150%"}}/>
</Paper>
    </Box>

    <Box sx={{display:"flex",flexDirection:"column",justifyContent:"space-evenly",marginTop:"1%",gap:"2rem"}}>
    <Paper sx={{display:"flex",flexDirection:"column",gap:"0.5rem",width:"90%",paddingTop:"3%",paddingBottom:"3%",paddingLeft:"8%",paddingRight:"3%",backgroundColor:"#fbefe5ff"}}>
<img src={second} alt="logo" style={{width:"200px",height:"170px",}}/>
<img src={second2} alt="logo" style={{width:"250px",height:"100px",marginLeft:"-15%",marginTop:"-23%"}}/>
</Paper>
  <Paper sx={{display:"flex",flexDirection:"column",gap:"0.5rem",width:"90%",paddingTop:"3%",paddingBottom:"3%",paddingLeft:"8%",paddingRight:"3%",backgroundColor:"#fbefe5ff"}}>
<img src={sixx} alt="logo" style={{width:"300px",height:"300px",marginTop:"-65%",marginLeft:"-35%"}}/>
<img src={six1} alt="logo" style={{width:"250px",height:"400px",marginLeft:"-10%",marginTop:"-150%"}}/>
</Paper>
    </Box>
    <Box sx={{display:"flex",flexDirection:"column",justifyContent:"space-evenly",marginTop:"1%",gap:"2rem"}}>
    <Paper sx={{display:"flex",flexDirection:"column",gap:"0.5rem",width:"90%",paddingTop:"3%",paddingBottom:"3%",paddingLeft:"8%",paddingRight:"3%",backgroundColor:"#fbefe5ff"}}>
<img src={second} alt="logo" style={{width:"200px",height:"170px",marginLeft:"0%"}}/>
<img src={third3} alt="logo" style={{width:"250px",height:"100px",marginLeft:"-34%",marginTop:"-23%"}}/>
</Paper>
  <Paper sx={{display:"flex",flexDirection:"column",gap:"0.5rem",width:"90%",paddingTop:"3%",paddingBottom:"3%",paddingLeft:"8%",paddingRight:"3%",backgroundColor:"#fbefe5ff"}}>
<img src={first} alt="logo" style={{width:"190px",height:"170px",}}/>
<img src={first1} alt="logo" style={{width:"250px",height:"100px",marginLeft:"14%",marginTop:"-23%"}}/>
</Paper>
    </Box>
    </Box>
        </Box>
    )
}
export default Twelve;