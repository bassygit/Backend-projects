import { connect } from "mongoose";

const ConnectDb = async () => {
            try {
                        await connect(process.env.MONGO_URI);
                        console.log('mongoDb don connect successfully oh')
            } catch (error) {
                        console.log('error as i de connect to db', error.message)

            }
}
export default ConnectDb;