<template>
  <div class="col-md-10">
    <div class="m-2 my-4">
      <div class="card my-2">
        <div class="card-body">
          <div style="overflow: hidden;">
            <h3 class="float-left">Costing</h3>
          </div>
          <div class="row">
            <div class="col-md-12">
              <form enctype="multipart/form-data" @submit.prevent="insert">
                <p class="text-center text-danger" v-if="$store?.state?.errors?.network_error">{{$store?.state?.errors?.network_error}}</p>
                <hr>
                <div class="row">

                  <!-- Serial Parent -->
                  <div class="col-md-12 my-2">
                    <div class="row">
                      <div class="col-md-12">
                        <select class="form-control" @change="getStoreData(insertData)" v-model="insertData.serial_id" required>
                          <option value="">Select Serial</option>
                          <option :value="serial.id" v-for="serial in serials" :key="serial.id">{{serial.name}}</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <!-- Yarn Parent -->
                  <div class="col-md-12 my-2">
                    <div class="form-check form-check-inline mb-2">
                      <!-- <input class="form-check-input" type="checkbox" id="yarn"> -->
                      <label class="form-check-label" for="yarn">
                        <strong>Yarn Price:</strong>
                      </label>
                    </div>
                    <div class="row">
                      <div class="col-12 col-md-3 col-lg-4">
                        <input type="number" class="form-control" v-model.number="insertData.yarn.price" step="0.01" min="0" placeholder="Yarn Price (per kg)">
                      </div>
                      <div class="col-12 col-md-4 col-lg-5">
                        <input type="number" class="form-control" v-model.number="insertData.yarn.weight" step="0.01" min="0" placeholder="Weight">
                      </div>
                      <div class="col-12 col-md-3 col-lg-3">
                        <strong>= TK {{insertData.yarn.total}}</strong>
                      </div>
                    </div>
                  </div>
                  <!-- Knitting Parent -->
                  <div class="col-md-12 my-2">
                    <div class="form-check form-check-inline mb-2">
                      <!-- <input class="form-check-input" type="checkbox" id="knitting"> -->
                      <label class="form-check-label" for="knitting">
                        <strong>Knitting Charge:</strong>
                      </label>
                    </div>
                    <div class="row">
                      <div class="col-12 col-md-3 col-lg-4">
                        <input type="number" class="form-control" v-model.number="insertData.knitting.price" step="0.01" min="0" placeholder="Knitting Price (per kg)">
                      </div>
                      <div class="col-12 col-md-4 col-lg-5">
                        <input type="number" class="form-control" v-model.number="insertData.knitting.weight" step="0.01" min="0" placeholder="Weight">
                      </div>
                      <div class="col-12 col-md-3 col-lg-3">
                        <strong>= TK {{insertData.knitting.total}}</strong>
                      </div>
                    </div>
                  </div>

                  <!-- Dyeing Parent -->
                  <div class="col-md-12 my-2">
                    <div class="form-check form-check-inline mb-2">
                      <!-- <input class="form-check-input" type="checkbox" id="dyeing"> -->
                      <label class="form-check-label" for="dyeing">
                        <strong>Dyeing Charge:</strong>
                      </label>
                    </div>
                    <div class="row">
                      <div class="col-12 col-md-9 col-lg-9">

                        <div class="row mx-2">
                          <div class="col-12">
                            <p class="my-2"><strong>Black:</strong></p> 
                          </div>
                          <div class="col-4">
                            <input type="number" class="form-control" v-model.number="insertData.dyeing.black.weight" step="0.01" min="0" placeholder="KG">
                          </div>
                          <div class="col-4">
                            <input type="number" class="form-control" v-model.number="insertData.dyeing.black.price" step="0.01" min="0" placeholder="Price">
                          </div>
                          <div class="col-4">
                            <strong>= {{insertData.dyeing.black.total}} TK</strong>
                          </div>
                        </div>

                        <div class="row mx-2">
                          <div class="col-12">
                            <p class="my-2"><strong>White:</strong></p> 
                          </div>
                          <div class="col-4">
                            <input type="number" class="form-control" v-model.number="insertData.dyeing.white.weight" step="0.01" min="0" placeholder="KG">
                          </div>
                          <div class="col-4">
                            <input type="number" class="form-control" v-model.number="insertData.dyeing.white.price" step="0.01" min="0" placeholder="Price">
                          </div>
                          <div class="col-4">
                            <strong>= {{insertData.dyeing.white.total}} TK</strong>
                          </div>
                        </div>

                        <div class="row mx-2">
                          <div class="col-12">
                            <p class="my-2"><strong>Average:</strong></p> 
                          </div>
                          <div class="col-4">
                            <input type="number" class="form-control" v-model.number="insertData.dyeing.average.weight" step="0.01" min="0" placeholder="KG">
                          </div>
                          <div class="col-4">
                            <input type="number" class="form-control" v-model.number="insertData.dyeing.average.price" step="0.01" min="0" placeholder="Price">
                          </div>
                          <div class="col-4">
                            <strong>= {{insertData.dyeing.average.total}} TK</strong>
                          </div>
                        </div>
                        
                        <div class="row mx-2">
                          <div class="col-12">
                            <p class="my-2"><strong>Reactive:</strong></p> 
                          </div>
                          <div class="col-4">
                            <input type="number" class="form-control" v-model.number="insertData.dyeing.reactive.weight" step="0.01" min="0" placeholder="KG">
                          </div>
                          <div class="col-4">
                            <input type="number" class="form-control" v-model.number="insertData.dyeing.reactive.price" step="0.01" min="0" placeholder="Price">
                          </div>
                          <div class="col-4">
                            <strong>= {{insertData.dyeing.reactive.total}} TK</strong>
                          </div>
                        </div>
                        <!-- Dyeing footer -->
                        <div class="row mx-2 my-3">
                          <div class="col-8 text-right">
                            <strong>Sub Total</strong>
                          </div>
                          <div class="col-4">
                            <strong>= {{insertData.dyeing.total}} TK</strong>
                          </div>
                        </div>

                      </div>
                      <div class="col-12 col-md-3 col-lg-3">
                        <strong>= TK {{insertData.dyeing.total}}</strong>
                      </div>
                    </div>
                  </div>

                  <!-- Printing Parent -->
                  <div class="col-md-12 my-2">
                    <div class="form-check form-check-inline mb-2">
                      <!-- <input class="form-check-input" type="checkbox" id="printing"> -->
                      <label class="form-check-label" for="printing">
                        <strong>Printing Charge:</strong>
                      </label>
                    </div>
                    <div class="row">
                      <div class="col-12 col-md-6 col-lg-6">
                        <input type="number" class="form-control" step="0.01" v-model.number="insertData.printing.dozen" min="0" placeholder="Dozen">
                      </div>
                      <div class="col-12 col-md-3 col-lg-3">
                        <input type="number" class="form-control" step="0.01" v-model.number="insertData.printing.price" min="0" placeholder="Price">
                      </div>
                      <div class="col-12 col-md-3 col-lg-3">
                        <strong>= TK {{insertData.printing.total}}</strong>
                      </div>
                    </div>
                  </div>

                  <!-- Cutting, sewing, finishing Parent -->
                  <div class="col-md-12 my-2">
                    <div class="form-check form-check-inline mb-2">
                      <!-- <input class="form-check-input" type="checkbox" id="cutting"> -->
                      <label class="form-check-label" for="cutting">
                        <strong>Cutting, Sewing, Finishing:</strong>
                      </label>
                    </div>
                    <div class="row">
                      <div class="col-12 col-md-6 col-lg-6">
                        <input type="number" class="form-control" step="0.01" min="0" v-model.number="insertData.cutting.dozen" placeholder="Dozen">
                      </div>
                      <div class="col-12 col-md-3 col-lg-3">
                        <input type="number" class="form-control" step="0.01" min="0" v-model.number="insertData.cutting.price" placeholder="Price">
                      </div>
                      <div class="col-12 col-md-3 col-lg-3">
                        <strong>= TK {{insertData.cutting.total}}</strong>
                      </div>
                    </div>
                  </div>

                  <!-- Accessories Parent-->
                  <div class="col-md-12 my-2">
                    <div class="form-check form-check-inline mb-2">
                      <!-- <input class="form-check-input" type="checkbox" id="accessories"> -->
                      <label class="form-check-label" for="accessories">
                        <strong>Accessories Charge:</strong>
                      </label>
                    </div>
                    <div class="row">
                      <div class="col-12 col-md-6 col-lg-6">

                        <div class="row mx-2 my-2" v-for="(value, key) in insertData.accessories.values" :key="key">
                        <div class="col-4">
                          <input type="text" class="form-control" v-model="value.title" step="0.01" min="0" placeholder="Title">
                        </div>
                        <div class="col-4">
                          <input type="number" class="form-control" v-model.number="value.price" step="0.01" min="0" placeholder="Price" required>
                        </div>
                        <div class="col-4">
                          <button v-if="key != 0" class="btn btn-danger btn-sm" type="button" @click="remove(insertData, 'accessories', key)"><i class="fa fa-trash"></i></button>
                        </div>
                      </div>

                      <!-- Accessories footer -->
                      <div class="row mx-2 my-3">
                        <div class="col-12">
                          <button class="btn btn-primary btn-sm" type="button" @click="more(insertData, 'accessories')">More</button>
                        </div>
                        <div class="col-4 text-right">
                          <strong>Sub Total</strong>
                        </div>
                        <div class="col-8">
                          <strong>= {{insertData.accessories.total}} TK</strong>
                        </div>
                      </div>

                    </div>
                    <div class="col-12 col-md-3 col-lg-3">
                      <!-- <strong>100ss KG</strong> -->
                    </div>
                    <div class="col-12 col-md-3 col-lg-3">
                      <strong>= TK {{insertData.accessories.total}}</strong>
                    </div>
                  </div>
                </div>

                <!-- Commercial Parent-->
                <div class="col-md-12 my-2">
                  <div class="form-check form-check-inline mb-2">
                    <!-- <input class="form-check-input" type="checkbox" id="commercial"> -->
                    <label class="form-check-label" for="commercial">
                      <strong>Commercial Expense:</strong>
                    </label>
                  </div>
                  <div class="row">
                    <div class="col-12 col-md-6 col-lg-6">
                      <div class="row mx-2 my-2" v-for="(value, key) in insertData.commercial.values" :key="key">
                        <div class="col-4">
                          <input type="text" class="form-control" v-model="value.title" step="0.01" min="0" placeholder="Title">
                        </div>
                        <div class="col-4">
                          <input type="number" class="form-control" v-model.number="value.price" step="0.01" min="0" placeholder="Price" required>
                        </div>
                        <div class="col-4">
                          <button v-if="key != 0" class="btn btn-danger btn-sm" type="button" @click="remove(insertData, 'commercial', key)"><i class="fa fa-trash"></i></button>
                        </div>
                      </div>
                      <!-- Commercial footer -->
                      <div class="row mx-2 my-3">
                        <div class="col-12">
                          <button class="btn btn-primary btn-sm" type="button" @click="more(insertData, 'commercial')">More</button>
                        </div>
                        <div class="col-4 text-right">
                          <strong>Sub Total</strong>
                        </div>
                        <div class="col-8">
                          <strong>= {{insertData.commercial.total}} TK</strong>
                        </div>
                      </div>

                    </div>
                    <div class="col-12 col-md-3 col-lg-3">
                      <!-- <strong>100 KG</strong> -->
                    </div>
                    <div class="col-12 col-md-3 col-lg-3">
                      <strong>= TK {{insertData.commercial.total}}</strong>
                    </div>
                  </div>
                </div>

                <!-- footer Parent -->
                <div class="col-md-12 my-2">
                  <div class="row">
                    <div class="col-12 col-md-9 col-lg-9 text-right">
                      <strong>Grand Total</strong>
                    </div>
                    <div class="col-12 col-md-3 col-lg-3">
                      <strong>= Tk {{insertData.total}} </strong>
                    </div>
                  </div>
                </div>
              </div>
              <div class="text-right">
                <TheButton :disabled="$store?.state?.loadding" :text="'Save Change'" :loading="$store.state.loadding"></TheButton>
              </div>
            </form>
            <hr>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
</template>
<script>
import { mapState } from 'vuex';
import TheButton from "../../../helper/TheButton.vue";
import myAxios from "../../../service/axios.js";
export default {
  data() {
    return {
      serials    : [],
      cloths     : [],
      sizes      : [],
      insertData : {
        serial_id   : '',
        total       : 0,
        yarn        : { total : 0, price : "", weight : "" },
        knitting    : { total : 0, price : "", weight : "" },
        dyeing      : {
          total     : 0,
          black     : { total : 0, weight : "", price : "" }, 
          white     : { total : 0, weight : "", price : "" }, 
          average   : { total : 0, weight : "", price : "" }, 
          reactive  : { total : 0, weight : "", price : "" }, 
        },
        printing    : { total : 0, price : "", dozen : "" },
        cutting     : { total : 0, price : "", dozen : "" },
        accessories : {
          total     : 0,
          values    : [
            { title : "", price : "" }
          ]
        },
        commercial  : {
          total     : 0,
          values    : [
            { title : "", price : "" }
          ]
        },
      }
    }
  },
  computed : {
    ...mapState('shipping', {
      dataList : state => state.dataList
    }),
  },
  watch : {
    'insertData' : {
      handler(newValue){
/* For yarn price */
        let yarnTotal       = newValue.yarn.price * newValue.yarn.weight;
        newValue.yarn.total = Math.round(yarnTotal * Math.pow(10, 5)) / Math.pow(10, 5);
/* For knitting */
        let knittingTotal = newValue.knitting.price * newValue.knitting.weight;
        newValue.knitting.total = Math.round(knittingTotal * Math.pow(10, 5)) / Math.pow(10, 5);
/* For Dyeing */
        let blackTotal              = newValue.dyeing.black.weight * newValue.dyeing.black.price;
        newValue.dyeing.black.total = blackTotal;
        let whiteTotal              = newValue.dyeing.white.weight * newValue.dyeing.white.price;
        newValue.dyeing.white.total = whiteTotal;
        let averageTotal              = newValue.dyeing.average.weight * newValue.dyeing.average.price;
        newValue.dyeing.average.total = averageTotal;
        let reactiveTotal              = newValue.dyeing.reactive.weight * newValue.dyeing.reactive.price;
        newValue.dyeing.reactive.total = reactiveTotal;
        newValue.dyeing.total = newValue.dyeing.black.total + newValue.dyeing.white.total + newValue.dyeing.average.total + newValue.dyeing.reactive.total;
/* For Printing */
        let printingTotal       = newValue.printing.price * newValue.printing.dozen;
        newValue.printing.total = printingTotal;
/* For Cutting */
        let cuttingTotal       = newValue.cutting.price * newValue.cutting.dozen;
        newValue.cutting.total = cuttingTotal;
/* For accessories */
        let totalAccess = 0;
        newValue.accessories.values.forEach((value) => {
          totalAccess += value.price != "" ? parseFloat(value.price) : 0;
        })
        newValue.accessories.total = totalAccess;
/* For commercial */
        let totalcommer = 0;
        newValue.commercial.values.forEach((value) => {
          totalcommer += value.price != "" ? parseFloat(value.price) : 0;
        })
        newValue.commercial.total = totalcommer;
/* For GrandTotal */
        let GrandTotal = newValue.yarn.total + newValue.knitting.total + newValue.dyeing.total + newValue.printing.total + newValue.cutting.total + newValue.accessories.total + newValue.commercial.total;
        newValue.total = Math.round(GrandTotal * Math.pow(10, 5)) / Math.pow(10, 5);
      },
      deep : true,
      immediate : false
    }
  },
  methods: {
    async serialList(){
      try{
        await myAxios
        .get("admin/getSerial", {
          headers : {
            "Authorization" : "Bearer "+localStorage.getItem('accessToken')
          }
        })
        .then((response) => {
          this.serials = response.data.data
        })
      }catch(err){
        console.log(err)
      }
    },
    async clothinglist(){
      try{
        await myAxios
        .get("admin/getClothing", {
          headers : {
            "Authorization" : "Bearer "+localStorage.getItem('accessToken')
          }
        })
        .then((response) => {
          this.cloths = response.data.data
        })
      }catch(err){
        console.log(err)
      }
    },      
    async sizelist(){
      try{
        await myAxios
        .get("admin/getSize", {
          headers : {
            "Authorization" : "Bearer "+localStorage.getItem('accessToken')
          }
        })
        .then((response) => {
          this.sizes = response.data.data
        })
      }catch(err){
        console.log(err)
      }
    },
    async getStoreData(data){
    if(data.serial_id && data.serial_id != ""){
      let store = {
        serial_id   : data?.serial_id
      }
      let res = await this.$store.dispatch("costing/getData", store);
      if(res){
        this.insertData = res.content;
      }else{
        this.insertData = { "serial_id": "", "total": 0, "yarn": { "total": 0, "price": "", "weight": "" }, "knitting": { "total": 0, "price": "", "weight": "" }, "dyeing": { "total": 0, "black": { "total": 0, "weight": "", "price": "" }, "white": { "total": 0, "weight": "", "price": "" }, "average": { "total": 0, "weight": "", "price": "" }, "reactive": { "total": 0, "weight": "", "price": "" } }, "printing": { "total": 0, "price": "", "dozen": "" }, "cutting": { "total": 0, "price": "", "dozen": "" }, "accessories": { "total": 0, "values": [ { "title": "", "price": 0 } ] }, "commercial": { "total": 0, "values": [ { "title": "", "price": 0 } ] } }
        this.insertData.serial_id   = data.serial_id;
      }
    }
  },
    more(data, identy){
      if(identy == "accessories"){
        data.accessories.values.push({ title: "", price: "" });
      }      
      else if(identy == "commercial"){
        data?.commercial?.values.push({ title: "", price: "" })
      }
    },
    remove(data, identy, index){
      if(identy == "accessories"){
        data.accessories.values.splice(index, 1);
      }      
      else if(identy == "commercial"){
        data.commercial.values.splice(index, 1);
      }
    },
    async insert(){
      let res = await this.$store.dispatch("costing/insert", this.insertData);
      if(res){
        this.toastr.success('Costing stored successfully.');
        this.insertData = { "serial_id": "", "total": 0, "yarn": { "total": 0, "price": "", "weight": "" }, "knitting": { "total": 0, "price": "", "weight": "" }, "dyeing": { "total": 0, "black": { "total": 0, "weight": "", "price": "" }, "white": { "total": 0, "weight": "", "price": "" }, "average": { "total": 0, "weight": "", "price": "" }, "reactive": { "total": 0, "weight": "", "price": "" } }, "printing": { "total": 0, "price": "", "dozen": "" }, "cutting": { "total": 0, "price": "", "dozen": "" }, "accessories": { "total": 0, "values": [ { "title": "", "price": "" } ] }, "commercial": { "total": 0, "values": [ { "title": "", "price": "" }]}}
        this.$router.push({name: 'CostingList'});
      }
    },
  },
  mounted(){
    this.serialList();
    this.clothinglist();
    this.sizelist();
  },
  components : {
    TheButton
  },
  created(){
    document.title = "Costing"
  }
};
</script>