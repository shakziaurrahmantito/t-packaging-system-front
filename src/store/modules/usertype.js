import myAxios from "../../service/axios.js";
export default {
	namespaced : true,
	state(){
		return {
			userlist 	: [],
		}
	},
	getters : {},
	mutations : {},
	actions : {
		async getAdmin(context){
			try{
				context.commit('loadding', true, {root: true});
				await myAxios
				.get("admin/userlist", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					},
					params : {
						user_type : 'admin'
					}
				})
				.then((response) => {
					context.state.userlist = response?.data?.data;
					context.commit('loadding', false, {root: true});
				})
			}catch(err){
				context.commit('loadding', false, {root: true});
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.errors, {root: true});
				}
				if(err?.response?.data.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		},
		async getStudent(context){

			try{
				context.commit('loadding', true, {root: true});
				await myAxios
				.get("admin/userlist", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					},
					params : {
						user_type : 'student'
					}
				})
				.then((response) => {
					context.state.userlist = response?.data?.data;
					context.commit('loadding', false, {root: true});
				})
			}catch(err){
				context.commit('loadding', false, {root: true});
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.errors, {root: true});
				}
				if(err?.response?.data.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}

		},
		async insert(context, payload){
			try{
				context.commit('loadding', true, {root: true});
				await myAxios
				.post("admin/adminregister", payload.data, {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.commit('loadding', false, {root: true});
					context.dispatch('getAdmin');
					payload.myModal.modal("hide");
				})
			}catch(err){
				let response = "";
				context.commit('loadding', false, {root: true});
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.data, {root: true});
				}
				if(err.response.data.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
				response = err.response.data.errors;
				throw response;
			}
		},
		async getAgency(context){

			try{
				context.commit('loadding', true, {root: true});
				await myAxios
				.get("admin/userlist", {
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					},
					params : {
						user_type : 'agency'
					}
				})
				.then((response) => {
					context.state.userlist = response?.data?.data;
					context.commit('loadding', false, {root: true});
				})
			}catch(err){
				context.commit('loadding', false, {root: true});
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.errors, {root: true});
				}
				if(err?.response?.data.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		},
		async activeInactive(context, payload){
			try{
				await myAxios
				.get("admin/userstatus", {
					params : {
						id : payload.id
					},
					headers : {
						"Authorization" : "Bearer "+localStorage.getItem('accessToken')
					}
				})
				.then(() => {
					context.dispatch('getAdmin');
				})
			}catch(err){
				context.commit('loadding', false, {root: true});
				if(err.code == "ERR_NETWORK"){
					context.commit('errors', {network_error : err.message}, {root: true});
				}else{
					context.commit('errors', err.response.data.errors, {root: true});
				}
				if(err.response.data.message == "Unauthenticated."){
					context.commit("autologout",{}, {root: true});
				}
			}
		}
	}
}