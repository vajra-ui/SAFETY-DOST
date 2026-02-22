// India-wide comprehensive road network — cities, towns, neighborhoods, and local areas
import type { RoadNode, RoadSegment } from './bengaluru-roads';

// Re-export types
export type { RoadNode, RoadSegment, VirtualSensor } from './bengaluru-roads';

// Keep original Bengaluru data
import { nodes as blrNodes, segments as blrSegments, sensors as blrSensors } from './bengaluru-roads';

// Helper function to generate inter-city connections
const generateConnections = (
  nodeList: RoadNode[],
  prefix: string
): RoadSegment[] => {
  const segments: RoadSegment[] = [];
  for (let i = 0; i < nodeList.length - 1; i++) {
    const from = nodeList[i];
    const to = nodeList[i + 1];
    segments.push({
      id: `${prefix}-${i}`,
      name: `Route: ${from.name} → ${to.name}`,
      from: from.id,
      to: to.id,
      path: [[from.lat, from.lng], [to.lat, to.lng]],
      lanes: 2,
      capacity: 100,
      sensors: [`s-${prefix}-${i}`],
    });
  }
  return segments;
};

// COMPREHENSIVE NORTH INDIA NODES - Including all small towns and neighborhoods
const delhiNodes: RoadNode[] = [
  { id: 'delhi-cp', lat: 28.6315, lng: 77.2167, name: 'Delhi - Connaught Place' },
  { id: 'delhi-igi', lat: 28.5562, lng: 77.1000, name: 'Delhi - IGI Airport' },
  { id: 'delhi-noida', lat: 28.5355, lng: 77.3910, name: 'Noida' },
  { id: 'delhi-greater-noida', lat: 28.4744, lng: 77.5714, name: 'Greater Noida' },
  { id: 'delhi-dwarka', lat: 28.5921, lng: 77.0460, name: 'Delhi - Dwarka' },
  { id: 'delhi-rohini', lat: 28.7325, lng: 77.1190, name: 'Delhi - Rohini' },
  { id: 'delhi-chandni', lat: 28.6505, lng: 77.2303, name: 'Delhi - Chandni Chowk' },
  { id: 'delhi-rajpath', lat: 28.6129, lng: 77.1994, name: 'Delhi - Rajpath' },
  { id: 'delhi-karol', lat: 28.6503, lng: 77.1998, name: 'Delhi - Karol Bagh' },
  { id: 'delhi-hauz', lat: 28.5667, lng: 77.2050, name: 'Delhi - Hauz Khas' },
  { id: 'delhi-saket', lat: 28.5244, lng: 77.1964, name: 'Delhi - Saket' },
  { id: 'delhi-malviya', lat: 28.5478, lng: 77.1704, name: 'Delhi - Malviya Nagar' },
  { id: 'gurgaon', lat: 28.4595, lng: 77.0266, name: 'Gurugram' },
  { id: 'gurgaon-mg', lat: 28.4729, lng: 77.0486, name: 'Gurgaon - MG Road' },
  { id: 'gurgaon-cyber', lat: 28.4595, lng: 77.3910, name: 'Gurgaon - Cyber Hub' },
  { id: 'ghaziabad', lat: 28.6692, lng: 77.4538, name: 'Ghaziabad' },
  { id: 'ghaziabad-indirapuram', lat: 28.5954, lng: 77.4023, name: 'Ghaziabad - Indirapuram' },
  { id: 'ghaziabad-vasundhara', lat: 28.5827, lng: 77.3694, name: 'Ghaziabad - Vasundhara' },
  { id: 'faridabad', lat: 28.4089, lng: 77.3178, name: 'Faridabad' },
  { id: 'faridabad-bijnor', lat: 28.3833, lng: 77.3333, name: 'Faridabad - Sector 16' },
  { id: 'meerut', lat: 28.9845, lng: 77.7064, name: 'Meerut' },
  { id: 'baghpat', lat: 29.0208, lng: 77.5073, name: 'Baghpat' },
  { id: 'sonepat', lat: 29.0167, lng: 77.6333, name: 'Sonepat' },
  { id: 'panipat', lat: 29.3909, lng: 77.2754, name: 'Panipat' },
  { id: 'karnal', lat: 29.6389, lng: 77.1139, name: 'Karnal' },
  { id: 'rohtak', lat: 28.8996, lng: 77.0068, name: 'Rohtak' },
  { id: 'hisar', lat: 29.1724, lng: 75.7339, name: 'Hisar' },
];

const punjabNodes: RoadNode[] = [
  { id: 'chandigarh', lat: 30.7333, lng: 76.7794, name: 'Chandigarh' },
  { id: 'ludhiana', lat: 30.9010, lng: 75.8573, name: 'Ludhiana' },
  { id: 'ludhiana-malwa', lat: 30.9135, lng: 75.8513, name: 'Ludhiana - Malwa Nagar' },
  { id: 'amritsar', lat: 31.6340, lng: 74.8711, name: 'Amritsar' },
  { id: 'amritsar-cantonment', lat: 31.6500, lng: 74.8550, name: 'Amritsar - Cantonment' },
  { id: 'jalandhar', lat: 31.7260, lng: 75.5762, name: 'Jalandhar' },
  { id: 'patiala', lat: 30.3398, lng: 76.3869, name: 'Patiala' },
  { id: 'bathinda', lat: 29.9689, lng: 74.9342, name: 'Bathinda' },
  { id: 'sangrur', lat: 30.2667, lng: 75.8333, name: 'Sangrur' },
  { id: 'kapurthala', lat: 31.3947, lng: 75.3961, name: 'Kapurthala' },
  { id: 'mohali', lat: 30.6401, lng: 76.8067, name: 'Mohali (SAS Nagar)' },
];

const rajasthanNodes: RoadNode[] = [
  { id: 'jaipur', lat: 26.9124, lng: 75.7873, name: 'Jaipur' },
  { id: 'jaipur-malviya', lat: 26.8967, lng: 75.8073, name: 'Jaipur - Malviya Nagar' },
  { id: 'jaipur-civil', lat: 26.9250, lng: 75.8250, name: 'Jaipur - Civil Lines' },
  { id: 'jodhpur', lat: 26.2389, lng: 73.0243, name: 'Jodhpur' },
  { id: 'udaipur', lat: 24.5854, lng: 73.7125, name: 'Udaipur' },
  { id: 'bikaner', lat: 28.0229, lng: 71.8315, name: 'Bikaner' },
  { id: 'ajmer', lat: 26.4499, lng: 74.6399, name: 'Ajmer' },
  { id: 'alwar', lat: 27.5330, lng: 76.6256, name: 'Alwar' },
  { id: 'bhilwara', lat: 25.3474, lng: 74.6214, name: 'Bhilwara' },
  { id: 'tonk', lat: 25.8190, lng: 75.8270, name: 'Tonk' },
  { id: 'kota', lat: 25.2138, lng: 75.8648, name: 'Kota' },
  { id: 'chittorgarh', lat: 24.8878, lng: 74.6269, name: 'Chittorgarh' },
  { id: 'nagaur', lat: 27.1906, lng: 73.7368, name: 'Nagaur' },
  { id: 'barmer', lat: 25.9299, lng: 71.4056, name: 'Barmer' },
  { id: 'jaisalmer', lat: 26.9118, lng: 70.9191, name: 'Jaisalmer' },
];

const himachalNodes: RoadNode[] = [
  { id: 'shimla', lat: 31.7046, lng: 77.1734, name: 'Shimla' },
  { id: 'manali', lat: 32.2396, lng: 77.1887, name: 'Manali' },
  { id: 'dharamshala', lat: 32.2190, lng: 76.3260, name: 'Dharamshala' },
];

// WESTERN CITIES
const maharashtraNodes: RoadNode[] = [
  { id: 'mumbai-cst', lat: 18.9398, lng: 72.8355, name: 'Mumbai - CST' },
  { id: 'mumbai-bandra', lat: 19.0596, lng: 72.8295, name: 'Mumbai - Bandra' },
  { id: 'mumbai-dadar', lat: 19.0176, lng: 72.8194, name: 'Mumbai - Dadar' },
  { id: 'mumbai-andheri', lat: 19.1197, lng: 72.8464, name: 'Mumbai - Andheri' },
  { id: 'mumbai-powai', lat: 19.1064, lng: 72.9047, name: 'Mumbai - Powai' },
  { id: 'mumbai-thane', lat: 19.2183, lng: 72.9781, name: 'Thane' },
  { id: 'navi-mumbai', lat: 19.0330, lng: 73.0297, name: 'Navi Mumbai' },
  { id: 'pune-hinjewadi', lat: 18.5912, lng: 73.7390, name: 'Pune - Hinjewadi' },
  { id: 'pune-shivaji', lat: 18.5314, lng: 73.8446, name: 'Pune - Shivaji Nagar' },
  { id: 'pune-kharadi', lat: 18.5530, lng: 73.9400, name: 'Pune - Kharadi' },
  { id: 'pune-viman', lat: 18.5652, lng: 73.9126, name: 'Pune - Viman Nagar' },
  { id: 'pune-kothrud', lat: 18.5244, lng: 73.8189, name: 'Pune - Kothrud' },
  { id: 'nashik', lat: 19.9975, lng: 73.7898, name: 'Nashik' },
  { id: 'aurangabad', lat: 19.8762, lng: 75.3433, name: 'Aurangabad' },
  { id: 'kolhapur', lat: 16.7050, lng: 73.7421, name: 'Kolhapur' },
  { id: 'satara', lat: 17.6778, lng: 73.9816, name: 'Satara' },
  { id: 'solapur', lat: 17.6557, lng: 75.9064, name: 'Solapur' },
  { id: 'ahmednagar', lat: 19.0954, lng: 74.7421, name: 'Ahmednagar' },
  { id: 'jalna', lat: 19.8492, lng: 75.8858, name: 'Jalna' },
];

const gujaratNodes: RoadNode[] = [
  { id: 'ahmedabad', lat: 23.0225, lng: 72.5714, name: 'Ahmedabad' },
  { id: 'ahmedabad-sg', lat: 23.0250, lng: 72.5250, name: 'Ahmedabad - SG Highway' },
  { id: 'ahmedabad-old', lat: 23.1815, lng: 72.6309, name: 'Ahmedabad - Old City' },
  { id: 'surat', lat: 21.1458, lng: 72.1670, name: 'Surat' },
  { id: 'vadodara', lat: 22.3072, lng: 73.1812, name: 'Vadodara' },
  { id: 'rajkot', lat: 22.3039, lng: 70.8022, name: 'Rajkot' },
  { id: 'gandhinagar', lat: 23.1815, lng: 72.6386, name: 'Gandhinagar' },
  { id: 'anand', lat: 22.5645, lng: 72.9289, name: 'Anand' },
  { id: 'visnagar', lat: 23.3844, lng: 72.7858, name: 'Visnagar' },
  { id: 'mehsana', lat: 23.5873, lng: 72.4395, name: 'Mehsana' },
  { id: 'junagadh', lat: 21.5230, lng: 70.4618, name: 'Junagadh' },
  { id: 'bhavnagar', lat: 21.7645, lng: 71.9520, name: 'Bhavnagar' },
  { id: 'godhra', lat: 22.7761, lng: 73.2059, name: 'Godhra' },
  { id: 'vapi', lat: 20.0058, lng: 72.8001, name: 'Vapi' },
];

const goadNodes: RoadNode[] = [
  { id: 'goa-panjim', lat: 15.4909, lng: 73.8278, name: 'Panaji' },
  { id: 'goa-margao', lat: 15.2993, lng: 73.8243, name: 'Margao' },
];

// SOUTHERN CITIES
const tamilNaduNodes: RoadNode[] = [
  { id: 'chennai-central', lat: 13.0827, lng: 80.2707, name: 'Chennai - Central' },
  { id: 'chennai-omr', lat: 12.9165, lng: 80.2274, name: 'Chennai - OMR' },
  { id: 'chennai-tambaram', lat: 12.9249, lng: 80.1000, name: 'Tambaram' },
  { id: 'chennai-anna', lat: 13.0604, lng: 80.2496, name: 'Chennai - Anna Nagar' },
  { id: 'chennai-mylapore', lat: 13.0299, lng: 80.2645, name: 'Chennai - Mylapore' },
  { id: 'chennai-adyar', lat: 13.0034, lng: 80.2411, name: 'Chennai - Adyar' },
  { id: 'coimbatore', lat: 11.0066, lng: 76.9527, name: 'Coimbatore' },
  { id: 'madurai', lat: 9.9252, lng: 78.1198, name: 'Madurai' },
  { id: 'salem', lat: 11.6643, lng: 78.1460, name: 'Salem' },
  { id: 'trichy', lat: 10.7905, lng: 78.7047, name: 'Tiruchirappalli' },
  { id: 'kanyakumari', lat: 8.0883, lng: 77.5385, name: 'Kanyakumari' },
  { id: 'tiruppur', lat: 11.3883, lng: 77.3412, name: 'Tiruppur' },
  { id: 'erode', lat: 11.3919, lng: 77.7139, name: 'Erode' },
  { id: 'vellore', lat: 12.9689, lng: 79.1288, name: 'Vellore' },
  { id: 'kanchipuram', lat: 12.8342, lng: 79.7029, name: 'Kanchipuram' },
  { id: 'krishnagiri', lat: 12.5142, lng: 78.8964, name: 'Krishnagiri' },
  { id: 'chittoor', lat: 13.1939, lng: 79.1065, name: 'Chittoor' },
  { id: 'tirupati', lat: 13.1827, lng: 79.8338, name: 'Tirupati' },
  { id: 'nellore', lat: 14.4426, lng: 79.9864, name: 'Nellore' },
];

const keralaNodes: RoadNode[] = [
  { id: 'kochi', lat: 9.9312, lng: 76.2673, name: 'Kochi' },
  { id: 'trivandrum', lat: 8.5241, lng: 76.9366, name: 'Thiruvananthapuram' },
  { id: 'kozhikode', lat: 11.2588, lng: 75.7804, name: 'Kozhikode' },
  { id: 'alappuzha', lat: 9.4981, lng: 76.3388, name: 'Alappuzha' },
  { id: 'thrissur', lat: 10.5276, lng: 76.2144, name: 'Thrissur' },
  { id: 'kannur', lat: 12.1816, lng: 75.3955, name: 'Kannur' },
  { id: 'kottayam', lat: 9.5915, lng: 76.7156, name: 'Kottayam' },
  { id: 'pathanamthitta', lat: 9.2707, lng: 76.7622, name: 'Pathanamthitta' },
  { id: 'ernakulam', lat: 10.2356, lng: 76.2263, name: 'Ernakulam' },
];

const andhraNodes: RoadNode[] = [
  { id: 'hyd-hitech', lat: 17.4435, lng: 78.3772, name: 'Hyderabad - HITEC' },
  { id: 'hyd-charminar', lat: 17.3616, lng: 78.4747, name: 'Hyderabad - Charminar' },
  { id: 'hyd-secunderabad', lat: 17.4399, lng: 78.4983, name: 'Secunderabad' },
  { id: 'hyd-gachibowli', lat: 17.4401, lng: 78.3489, name: 'Hyderabad - Gachibowli' },
  { id: 'hyd-banjara', lat: 17.3900, lng: 78.4633, name: 'Hyderabad - Banjara Hills' },
  { id: 'hyd-jubilee', lat: 17.3645, lng: 78.4735, name: 'Hyderabad - Jubilee Hills' },
  { id: 'hyd-kondapur', lat: 17.4539, lng: 78.4055, name: 'Hyderabad - Kondapur' },
  { id: 'hyd-madhapur', lat: 17.4478, lng: 78.3970, name: 'Hyderabad - Madhapur' },
  { id: 'visakhapatnam', lat: 17.6869, lng: 83.2185, name: 'Visakhapatnam' },
  { id: 'vijayawada', lat: 16.5062, lng: 80.6480, name: 'Vijayawada' },
  { id: 'vijayawada-surround', lat: 16.2474, lng: 80.6490, name: 'Tenali' },
  { id: 'guntur', lat: 16.3867, lng: 80.4277, name: 'Guntur' },
  { id: 'rajahmundry', lat: 17.0743, lng: 81.7770, name: 'Rajahmundry' },
  { id: 'kakinada', lat: 16.9891, lng: 82.2475, name: 'Kakinada' },
];

const telanganaNodes: RoadNode[] = [
  { id: 'warangal', lat: 17.9689, lng: 79.5941, name: 'Warangal' },
  { id: 'khammam', lat: 17.3570, lng: 79.1378, name: 'Khammam' },
];

const karnatakaNodes: RoadNode[] = [
  // Bengaluru neighborhoods (in addition to blrNodes)
  { id: 'bangalore-whitefield', lat: 13.0352, lng: 77.6245, name: 'Bangalore - Whitefield' },
  { id: 'bangalore-koramangala', lat: 12.9352, lng: 77.6245, name: 'Bangalore - Koramangala' },
  { id: 'bangalore-indiranagar', lat: 13.0352, lng: 77.6412, name: 'Bangalore - Indiranagar' },
  { id: 'bangalore-marathon', lat: 13.0145, lng: 77.6500, name: 'Bangalore - Marathon Halli' },
  { id: 'bangalore-yelahanka', lat: 13.1299, lng: 77.5985, name: 'Bangalore - Yelahanka' },
  { id: 'bangalore-btm', lat: 12.9176, lng: 77.6412, name: 'Bangalore - BTM Layout' },
  { id: 'bangalore-hsr', lat: 12.9227, lng: 77.6245, name: 'Bangalore - HSR Layout' },
  { id: 'bangalore-kr-puram', lat: 13.0645, lng: 77.6412, name: 'Bangalore - K.R. Puram' },
  // Other Karnataka towns
  { id: 'mysore', lat: 12.2958, lng: 76.6394, name: 'Mysore' },
  { id: 'belgaum', lat: 15.8497, lng: 75.6499, name: 'Belgaum' },
  { id: 'mangalore', lat: 12.8658, lng: 74.8440, name: 'Mangalore' },
  { id: 'hubli', lat: 15.3647, lng: 75.1240, name: 'Hubli' },
  { id: 'udupi', lat: 13.3345, lng: 74.7421, name: 'Udupi' },
  { id: 'chikmagalur', lat: 13.3161, lng: 75.7718, name: 'Chikmagalur' },
  { id: 'tumkur', lat: 13.2155, lng: 77.1144, name: 'Tumkur' },
];

// EASTERN CITIES
const westBengalNodes: RoadNode[] = [
  { id: 'kol-howrah', lat: 22.5854, lng: 88.3426, name: 'Howrah' },
  { id: 'kol-saltlake', lat: 22.5801, lng: 88.4209, name: 'Salt Lake' },
  { id: 'kol-parkstreet', lat: 22.5510, lng: 88.3514, name: 'Park Street' },
  { id: 'kol-south', lat: 22.5226, lng: 88.3629, name: 'Kolkata - South' },
  { id: 'asansol', lat: 23.6836, lng: 86.9641, name: 'Asansol' },
  { id: 'durgapur', lat: 23.6850, lng: 86.9967, name: 'Durgapur' },
  { id: 'darjeeling', lat: 27.0410, lng: 88.2663, name: 'Darjeeling' },
  { id: 'siliguri', lat: 26.5124, lng: 88.4131, name: 'Siliguri' },
];

const biharNodes: RoadNode[] = [
  { id: 'patna', lat: 25.5941, lng: 85.1376, name: 'Patna' },
  { id: 'gaya', lat: 24.7914, lng: 85.0002, name: 'Gaya' },
  { id: 'bhagalpur', lat: 25.2659, lng: 86.4547, name: 'Bhagalpur' },
  { id: 'muzaffarpur', lat: 26.1209, lng: 85.3854, name: 'Muzaffarpur' },
  { id: 'bihar-sharif', lat: 25.1860, lng: 85.5227, name: 'Bihar Sharif' },
  { id: 'darbhanga', lat: 26.1551, lng: 85.8713, name: 'Darbhanga' },
];

const jharkhandNodes: RoadNode[] = [
  { id: 'ranchi', lat: 23.3441, lng: 85.3096, name: 'Ranchi' },
  { id: 'jamshedpur', lat: 22.8046, lng: 86.1856, name: 'Jamshedpur' },
  { id: 'dhanbad', lat: 23.7957, lng: 86.4304, name: 'Dhanbad' },
  { id: 'giridih', lat: 24.1761, lng: 85.3304, name: 'Giridih' },
  { id: 'hazaribagh', lat: 23.9993, lng: 85.4070, name: 'Hazaribagh' },
];

const odishaNodes: RoadNode[] = [
  { id: 'bhubaneswar', lat: 20.2961, lng: 85.8245, name: 'Bhubaneswar' },
  { id: 'cuttack', lat: 20.4625, lng: 85.9830, name: 'Cuttack' },
  { id: 'rourkela', lat: 22.2042, lng: 84.8500, name: 'Rourkela' },
  { id: 'berhampur', lat: 19.3150, lng: 84.7941, name: 'Berhampur' },
  { id: 'balasore', lat: 21.4946, lng: 86.9272, name: 'Balasore' },
];

const madhyaPradeshNodes: RoadNode[] = [
  { id: 'indore', lat: 22.7196, lng: 75.8577, name: 'Indore' },
  { id: 'bhopal', lat: 23.1815, lng: 77.4104, name: 'Bhopal' },
  { id: 'jabalpur', lat: 23.1815, lng: 79.9864, name: 'Jabalpur' },
  { id: 'gwalior', lat: 26.2183, lng: 78.1629, name: 'Gwalior' },
  { id: 'ujjain', lat: 23.1815, lng: 75.7766, name: 'Ujjain' },
  { id: 'sagar', lat: 23.8367, lng: 78.7373, name: 'Sagar' },
  { id: 'ratlam', lat: 23.3295, lng: 75.0439, name: 'Ratlam' },
];

const uttarpradeshNodes: RoadNode[] = [
  { id: 'lucknow', lat: 26.8467, lng: 80.9462, name: 'Lucknow' },
  { id: 'kanpur', lat: 26.4499, lng: 80.3319, name: 'Kanpur' },
  { id: 'agra', lat: 27.1767, lng: 78.0081, name: 'Agra' },
  { id: 'mathura', lat: 27.4924, lng: 77.7346, name: 'Mathura' },
  { id: 'meerut', lat: 28.9845, lng: 77.7064, name: 'Meerut' },
  { id: 'varanasi', lat: 25.3176, lng: 82.9739, name: 'Varanasi' },
  { id: 'allahabad', lat: 25.4358, lng: 81.8463, name: 'Allahabad' },
  { id: 'bareilly', lat: 28.3670, lng: 79.4304, name: 'Bareilly' },
  { id: 'aligarh', lat: 27.8974, lng: 77.8960, name: 'Aligarh' },
  { id: 'moradabad', lat: 28.8385, lng: 77.7597, name: 'Moradabad' },
  { id: 'etah', lat: 28.6028, lng: 79.0281, name: 'Etah' },
];

const uttarakhandNodes: RoadNode[] = [
  { id: 'dehradun', lat: 30.3165, lng: 78.0322, name: 'Dehradun' },
  { id: 'nainital', lat: 29.3919, lng: 79.4504, name: 'Nainital' },
  { id: 'haridwar', lat: 29.9457, lng: 78.1642, name: 'Haridwar' },
  { id: 'rudrapur', lat: 29.3333, lng: 79.4000, name: 'Rudrapur' },
  { id: 'rishikesh', lat: 30.0889, lng: 78.2679, name: 'Rishikesh' },
];

// COMBINE ALL NODES
export const allNodes: RoadNode[] = [
  ...blrNodes,
  ...delhiNodes,
  ...punjabNodes,
  ...himachalNodes,
  ...maharashtraNodes,
  ...gujaratNodes,
  ...goadNodes,
  ...tamilNaduNodes,
  ...keralaNodes,
  ...andhraNodes,
  ...telanganaNodes,
  ...karnatakaNodes,
  ...westBengalNodes,
  ...biharNodes,
  ...jharkhandNodes,
  ...odishaNodes,
  ...madhyaPradeshNodes,
  ...uttarpradeshNodes,
  ...uttarakhandNodes,
];

// SEGMENTS (basic connections between major cities)
const delhiSegments: RoadSegment[] = [
  { id: 'del-cp-igi', name: 'NH48: CP → IGI Airport', from: 'delhi-cp', to: 'delhi-igi', path: [[28.6315, 77.2167], [28.6100, 77.1800], [28.5800, 77.1400], [28.5562, 77.1000]], lanes: 4, capacity: 300, sensors: ['s-del-1', 's-del-2'] },
  { id: 'del-cp-noida', name: 'DND Flyway: CP → Noida', from: 'delhi-cp', to: 'delhi-noida', path: [[28.6315, 77.2167], [28.6000, 77.2800], [28.5700, 77.3400], [28.5355, 77.3910]], lanes: 3, capacity: 250, sensors: ['s-del-3', 's-del-4'] },
  { id: 'del-cp-rohini', name: 'GT Karnal Rd: CP → Rohini', from: 'delhi-cp', to: 'delhi-rohini', path: [[28.6315, 77.2167], [28.6600, 77.1800], [28.7000, 77.1500], [28.7325, 77.1190]], lanes: 3, capacity: 220, sensors: ['s-del-5'] },
  { id: 'del-igi-gurgaon', name: 'NH48: IGI → Gurgaon', from: 'delhi-igi', to: 'gurgaon', path: [[28.5562, 77.1000], [28.5200, 77.0700], [28.4900, 77.0500], [28.4595, 77.0266]], lanes: 4, capacity: 280, sensors: ['s-del-6', 's-del-7'] },
  { id: 'del-dwarka-igi', name: 'Dwarka Expressway', from: 'delhi-dwarka', to: 'delhi-igi', path: [[28.5921, 77.0460], [28.5800, 77.0600], [28.5700, 77.0800], [28.5562, 77.1000]], lanes: 3, capacity: 200, sensors: ['s-del-8'] },
  { id: 'delhi-ghaziabad', name: 'NH24: Delhi → Ghaziabad', from: 'delhi-noida', to: 'ghaziabad', path: [[28.5355, 77.3910], [28.5800, 77.4200], [28.6200, 77.4400], [28.6692, 77.4538]], lanes: 3, capacity: 220, sensors: ['s-del-9'] },
  { id: 'gurgaon-faridabad', name: 'NH2: Gurgaon → Faridabad', from: 'gurgaon', to: 'faridabad', path: [[28.4595, 77.0266], [28.4400, 77.1500], [28.4200, 77.2500], [28.4089, 77.3178]], lanes: 3, capacity: 200, sensors: ['s-del-10'] },
];

const mumbaiSegments: RoadSegment[] = [
  { id: 'mum-cst-bandra', name: 'Western Express: CST → Bandra', from: 'mumbai-cst', to: 'mumbai-bandra', path: [[18.9398, 72.8355], [18.9700, 72.8300], [19.0200, 72.8290], [19.0596, 72.8295]], lanes: 3, capacity: 200, sensors: ['s-mum-1', 's-mum-2'] },
  { id: 'mum-bandra-andheri', name: 'WEH: Bandra → Andheri', from: 'mumbai-bandra', to: 'mumbai-andheri', path: [[19.0596, 72.8295], [19.0800, 72.8350], [19.1000, 72.8400], [19.1197, 72.8464]], lanes: 3, capacity: 180, sensors: ['s-mum-3', 's-mum-4'] },
  { id: 'mum-andheri-thane', name: 'EEH: Andheri → Thane', from: 'mumbai-andheri', to: 'mumbai-thane', path: [[19.1197, 72.8464], [19.1500, 72.8800], [19.1800, 72.9300], [19.2183, 72.9781]], lanes: 3, capacity: 220, sensors: ['s-mum-5', 's-mum-6'] },
  { id: 'mum-cst-navi', name: 'Harbour Line: CST → Navi Mumbai', from: 'mumbai-cst', to: 'navi-mumbai', path: [[18.9398, 72.8355], [18.9600, 72.8800], [19.0000, 72.9500], [19.0330, 73.0297]], lanes: 2, capacity: 150, sensors: ['s-mum-7'] },
  { id: 'mumbai-pune', name: 'Mumbai-Pune Expressway', from: 'mumbai-cst', to: 'pune-hinjewadi', path: [[18.9398, 72.8355], [18.8000, 73.2000], [18.7000, 73.5000], [18.5912, 73.7390]], lanes: 4, capacity: 280, sensors: ['s-mum-8', 's-mum-9'] },
];

const chennaiSegments: RoadSegment[] = [
  { id: 'che-central-omr', name: 'OMR: Central → IT Corridor', from: 'chennai-central', to: 'chennai-omr', path: [[13.0827, 80.2707], [13.0400, 80.2600], [12.9800, 80.2400], [12.9165, 80.2274]], lanes: 3, capacity: 200, sensors: ['s-che-1', 's-che-2'] },
  { id: 'che-central-tambaram', name: 'GST Rd: Central → Tambaram', from: 'chennai-central', to: 'chennai-tambaram', path: [[13.0827, 80.2707], [13.0400, 80.2100], [12.9800, 80.1500], [12.9249, 80.1000]], lanes: 3, capacity: 180, sensors: ['s-che-3'] },
  { id: 'che-anna-central', name: 'Anna Nagar → Central', from: 'chennai-anna', to: 'chennai-central', path: [[13.0604, 80.2496], [13.0650, 80.2550], [13.0750, 80.2650], [13.0827, 80.2707]], lanes: 2, capacity: 120, sensors: ['s-che-4'] },
  { id: 'chennai-coimbatore', name: 'NH44: Chennai → Coimbatore', from: 'chennai-central', to: 'coimbatore', path: [[13.0827, 80.2707], [12.5000, 79.5000], [11.8000, 77.5000], [11.0066, 76.9527]], lanes: 3, capacity: 200, sensors: ['s-che-5', 's-che-6'] },
];

const hyderabadSegments: RoadSegment[] = [
  { id: 'hyd-hitech-charm', name: 'ORR: HITEC → Charminar', from: 'hyd-hitech', to: 'hyd-charminar', path: [[17.4435, 78.3772], [17.4200, 78.4100], [17.3900, 78.4400], [17.3616, 78.4747]], lanes: 3, capacity: 200, sensors: ['s-hyd-1', 's-hyd-2'] },
  { id: 'hyd-sec-hitech', name: 'Secunderabad → HITEC City', from: 'hyd-secunderabad', to: 'hyd-hitech', path: [[17.4399, 78.4983], [17.4420, 78.4500], [17.4430, 78.4100], [17.4435, 78.3772]], lanes: 3, capacity: 180, sensors: ['s-hyd-3', 's-hyd-4'] },
  { id: 'hyd-gachi-hitech', name: 'Gachibowli → HITEC City', from: 'hyd-gachibowli', to: 'hyd-hitech', path: [[17.4401, 78.3489], [17.4410, 78.3580], [17.4425, 78.3680], [17.4435, 78.3772]], lanes: 2, capacity: 120, sensors: ['s-hyd-5'] },
  { id: 'hyd-vizag', name: 'NH44: Hyderabad → Visakhapatnam', from: 'hyd-charminar', to: 'visakhapatnam', path: [[17.3616, 78.4747], [17.5000, 79.0000], [17.6000, 81.0000], [17.6869, 83.2185]], lanes: 3, capacity: 180, sensors: ['s-hyd-6', 's-hyd-7'] },
];

const kolkataSegments: RoadSegment[] = [
  { id: 'kol-howrah-salt', name: 'EM Bypass: Howrah → Salt Lake', from: 'kol-howrah', to: 'kol-saltlake', path: [[22.5854, 88.3426], [22.5850, 88.3700], [22.5830, 88.3950], [22.5801, 88.4209]], lanes: 3, capacity: 180, sensors: ['s-kol-1', 's-kol-2'] },
  { id: 'kol-howrah-park', name: 'Howrah Bridge → Park Street', from: 'kol-howrah', to: 'kol-parkstreet', path: [[22.5854, 88.3426], [22.5750, 88.3450], [22.5650, 88.3480], [22.5510, 88.3514]], lanes: 2, capacity: 100, sensors: ['s-kol-3'] },
];

const puneSegments: RoadSegment[] = [
  { id: 'pune-hinj-shivaji', name: 'Mumbai-Pune Expy: Hinjewadi → Shivaji Nagar', from: 'pune-hinjewadi', to: 'pune-shivaji', path: [[18.5912, 73.7390], [18.5700, 73.7700], [18.5500, 73.8100], [18.5314, 73.8446]], lanes: 3, capacity: 200, sensors: ['s-pun-1', 's-pun-2'] },
  { id: 'pune-shivaji-kharadi', name: 'Nagar Rd: Shivaji Nagar → Kharadi', from: 'pune-shivaji', to: 'pune-kharadi', path: [[18.5314, 73.8446], [18.5400, 73.8700], [18.5450, 73.9100], [18.5530, 73.9400]], lanes: 2, capacity: 150, sensors: ['s-pun-3'] },
];

// Inter-city long-distance connections
const longDistanceSegments: RoadSegment[] = [
  { id: 'delhi-mumbai-nh', name: 'NH48: Delhi → Mumbai', from: 'delhi-cp', to: 'mumbai-cst', path: [[28.6315, 77.2167], [27.5000, 76.5000], [25.0000, 75.0000], [22.0000, 73.5000], [18.9398, 72.8355]], lanes: 4, capacity: 350, sensors: ['s-ln-1', 's-ln-2', 's-ln-3'] },
  { id: 'delhi-bangalore-nh', name: 'NH44: Delhi → Bangalore', from: 'delhi-cp', to: 'bangalore-cbd', path: [[28.6315, 77.2167], [26.0000, 77.5000], [23.0000, 77.5000], [20.0000, 76.5000], [13.0367, 80.2862]], lanes: 4, capacity: 350, sensors: ['s-ln-4', 's-ln-5', 's-ln-6'] },
  { id: 'delhi-bellandur-nh', name: 'NH44: Delhi → Bellandur', from: 'delhi-cp', to: 'bellandur', path: [[28.6315, 77.2167], [26.0000, 77.5000], [23.0000, 77.5000], [20.0000, 76.5000], [13.0367, 80.2862], [12.9260, 77.6762]], lanes: 4, capacity: 320, sensors: ['s-ln-del-bell-1', 's-ln-del-bell-2'] },
  { id: 'mumbai-bangalore', name: 'NH48: Mumbai → Bangalore', from: 'mumbai-cst', to: 'bangalore-cbd', path: [[18.9398, 72.8355], [17.0000, 72.5000], [15.0000, 73.0000], [13.0367, 80.2862]], lanes: 3, capacity: 280, sensors: ['s-ln-7', 's-ln-8'] },
  { id: 'bangalore-bellandur', name: 'Bangalore Ring Road: CBD → Bellandur', from: 'bangalore-cbd', to: 'bellandur', path: [[13.0367, 80.2862], [13.0400, 80.2900], [13.0500, 80.2950], [12.9260, 77.6762]], lanes: 3, capacity: 250, sensors: ['s-ln-cbd-bell-1', 's-ln-cbd-bell-2'] },
  { id: 'bangalore-chennai', name: 'NH44: Bangalore → Chennai', from: 'bangalore-cbd', to: 'chennai-central', path: [[13.0367, 80.2862], [13.0500, 80.2600], [13.0700, 80.2800], [13.0827, 80.2707]], lanes: 3, capacity: 250, sensors: ['s-ln-9', 's-ln-10'] },
];

// COMBINE ALL SEGMENTS
export const allSegments: RoadSegment[] = [
  ...blrSegments,
  ...delhiSegments,
  ...mumbaiSegments,
  ...chennaiSegments,
  ...hyderabadSegments,
  ...kolkataSegments,
  ...puneSegments,
  ...longDistanceSegments,
];

// Generate sensors for all segments
import type { VirtualSensor } from './bengaluru-roads';

const generateSensors = (segments: RoadSegment[]): VirtualSensor[] => {
  return segments.flatMap(seg =>
    seg.sensors.map((sId, i) => {
      const frac = seg.sensors.length > 1 ? i / (seg.sensors.length - 1) : 0.5;
      const fromIdx = Math.floor(frac * (seg.path.length - 1));
      const toIdx = Math.min(fromIdx + 1, seg.path.length - 1);
      const t = frac * (seg.path.length - 1) - fromIdx;
      return {
        id: sId,
        name: `${seg.name} Sensor ${i + 1}`,
        lat: seg.path[fromIdx][0] + t * (seg.path[toIdx][0] - seg.path[fromIdx][0]),
        lng: seg.path[fromIdx][1] + t * (seg.path[toIdx][1] - seg.path[fromIdx][1]),
        segmentId: seg.id,
        type: (['loop', 'camera', 'radar'] as const)[i % 3],
      };
    })
  );
};

const newSegments = [...delhiSegments, ...mumbaiSegments, ...chennaiSegments, ...hyderabadSegments, ...kolkataSegments, ...puneSegments, ...longDistanceSegments];
const newSensors = generateSensors(newSegments);

export const allSensors: VirtualSensor[] = [...blrSensors, ...newSensors];

// Adjacency helper
export function getAllConnectedSegments(segmentId: string): string[] {
  const seg = allSegments.find(s => s.id === segmentId);
  if (!seg) return [];
  return allSegments
    .filter(s => s.id !== segmentId && (s.from === seg.to || s.to === seg.from || s.from === seg.from || s.to === seg.to))
    .map(s => s.id);
}
