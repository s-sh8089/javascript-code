// Vue instance 1
let app1 = new Vue({
  el: '#app1',
  components: {
  },
  data: {
    // TODO: ISBBNを複数にしてリクエスト
    code: ["978-4", "0888", "1758", "3"],
    apiUrl: "https://api.openbd.jp/v1/get",
    results:[],
  },
  methods: {
    submitIsbn(){
      axios({
        method: "GET",
        url: this.apiUrl,
        params: {
          isbn: `${this.code[0]}-${this.code[1]}-${this.code[2]}-${this.code[3]}`,
        }
      })
      .then((response) => {
        let detailData = response.data[0];
        this.results = detailData["onix"]["CollateralDetail"]["TextContent"];
      })
      .catch((error) => {
        window.alert(error);
      });
    },
  },
});