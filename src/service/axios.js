import axios from "axios";
const myAxios = axios.create({
	baseURL : 'https://sm.bluebelltex.com/backend/public/api/',
	// baseURL : 'http://172.16.10.249/PackagingSystem/public/api/',
	timeout : 60000
});

export default myAxios;