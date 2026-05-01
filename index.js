//create express app
const app = express();
const port = 7777;
app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send("api is ready for use");
})

app.listen(port, () => {
    console.log('sever is running on port ${port}');
})