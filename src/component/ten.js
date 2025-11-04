import * as React from 'react';
import Box from '@mui/material/Box';
import { Typography,Button } from '@mui/material';
import check from '../assests/check.png';
function Ten(){
    return(
        <Box sx={{paddingTop:"4%",paddingBottom:"3%",paddingLeft:"5%",backgroundColor:"#fbefe5ff",paddingRight:"5%"}}>
    <Typography sx={{fontFamily:"Montserrat",fontSize:"37px",fontWeight:"700",width:"70%",color:"rgb(31, 26, 78)",}}>
                Design that Fits Your Budget!
            </Typography>
<Typography sx={{fontFamily:"inter",fontSize:"21px",fontWeight:"300",width:"97%",color:"rgb(31, 26, 78)",marginTop:"1%"}}>
                Break down your design journey into manageable phases, each delivering tangible results. Pay for value, not just deliverables. Let's build your dream product, step by step.
            </Typography>
            <Box sx={{display:"flex",flexDirection:"row",justifyContent:"space-between",marginRight:"3%",marginTop:"1%"}}>
    <Typography sx={{fontFamily:"Montserrat",fontSize:"37px",fontWeight:"700",color:"rgb(31, 26, 78)",}}>
                    What our plan includes,
                </Typography>
                <Button component="a" href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0ZU1uUy-AurKW01V213TADo1OfhH96TpuXPX2luI5ZeHsJg1WJxJsBdgRgF8u3ft6Txp9A-7aJ" sx={{color:"white",backgroundColor:"rgb(189, 80, 158)",fontFamily:"inter",fontSize:"20px",fontWeight:"600",borderRadius:"40px",width:"20%",  boxShadow: '0 12px 15px rgba(155, 28, 119, 1)',paddingTop:'0.5%',paddingBottom:"0.5%",paddingLeft:"1%",paddingRight:"1%"}}>
        Book Call
       </Button>
            </Box>
        <Box sx={{display:"flex",flexDirection:"row",justifyContent:"space-evenly",marginRight:"3%",marginTop:"3%",marginLeft:"-5%"}}>
<Box sx={{display:"flex",flexDirection:"column",justifyContent:"space-evenly",marginTop:"1%"}}>
    <Box sx={{display:"flex",flexDirection:"row",gap:"0.5rem"}}>
<img src={check} alt="logo" style={{width:"30px",height:"30px",borderRadius:"50%"}}/>
<Typography sx={{fontFamily:"inter",fontSize:"21px",fontWeight:"500",width:"97%",color:"rgb(31, 26, 78)"}}>
    Top Notch Quality At Your Finger Tips
</Typography>
    </Box>
     <Box sx={{display:"flex",flexDirection:"row",gap:"0.5rem",marginTop:"2%"}}>
<img src={check} alt="logo" style={{width:"30px",height:"30px",borderRadius:"50%"}}/>
<Typography sx={{fontFamily:"inter",fontSize:"21px",fontWeight:"500",width:"97%",color:"rgb(31, 26, 78)"}}>
Pay Fix Monthly Rates</Typography>
    </Box>
     <Box sx={{display:"flex",flexDirection:"row",gap:"0.5rem",marginTop:"2%"}}>
<img src={check} alt="logo" style={{width:"30px",height:"30px",borderRadius:"50%"}}/>
<Typography sx={{fontFamily:"inter",fontSize:"21px",fontWeight:"500",width:"97%",color:"rgb(31, 26, 78)"}}>
Revisons Until Perfection</Typography>
    </Box>
</Box>

<Box sx={{display:"flex",flexDirection:"column",justifyContent:"space-evenly",marginTop:"1%",}}>
    <Box sx={{display:"flex",flexDirection:"row",gap:"0.5rem",marginLeft:"0%"}}>
<img src={check} alt="logo" style={{width:"30px",height:"30px",borderRadius:"50%"}}/>
<Typography sx={{fontFamily:"inter",fontSize:"21px",fontWeight:"500",width:"97%",color:"rgb(31, 26, 78)"}}>
Unique & 100% Your's Design</Typography>
    </Box>
     <Box sx={{display:"flex",flexDirection:"row",gap:"0.5rem",marginTop:"2%"}}>
<img src={check} alt="logo" style={{width:"30px",height:"30px",borderRadius:"50%"}}/>
<Typography sx={{fontFamily:"inter",fontSize:"21px",fontWeight:"500",color:"rgb(31, 26, 78)"}}>
Project Planning & Collaboration</Typography>
    </Box>
     <Box sx={{display:"flex",flexDirection:"row",gap:"0.5rem",marginTop:"2%"}}>
<img src={check} alt="logo" style={{width:"30px",height:"30px",borderRadius:"50%"}}/>
<Typography sx={{fontFamily:"inter",fontSize:"21px",fontWeight:"500",width:"97%",color:"rgb(31, 26, 78)"}}>
Pause Anytime</Typography>
    </Box>
</Box>

<Box sx={{display:"flex",flexDirection:"column",justifyContent:"space-evenly",marginTop:"1%",}}>
    <Box sx={{display:"flex",flexDirection:"row",gap:"0.5rem",marginLeft:"0%"}}>
<img src={check} alt="logo" style={{width:"30px",height:"30px",borderRadius:"50%"}}/>
<Typography sx={{fontFamily:"inter",fontSize:"21px",fontWeight:"500",width:"97%",color:"rgb(31, 26, 78)"}}>
Lightning Fast Delivery
</Typography>
    </Box>
     <Box sx={{display:"flex",flexDirection:"row",gap:"0.5rem",marginTop:"2%"}}>
<img src={check} alt="logo" style={{width:"30px",height:"30px",borderRadius:"50%"}}/>
<Typography sx={{fontFamily:"inter",fontSize:"21px",fontWeight:"500",color:"rgb(31, 26, 78)"}}>
Weekly 30 Minutes Status Call</Typography>
    </Box>
     <Box sx={{display:"flex",flexDirection:"row",gap:"0.5rem",marginTop:"2%"}}>
<img src={check} alt="logo" style={{width:"30px",height:"30px",borderRadius:"50%"}}/>
<Typography sx={{fontFamily:"inter",fontSize:"21px",fontWeight:"500",width:"97%",color:"rgb(31, 26, 78)"}}>
Dedicated Designer</Typography>
    </Box>
</Box>
        </Box>
        </Box>
    )
}
export default Ten;