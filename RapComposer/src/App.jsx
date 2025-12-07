import {Button, Card, ColorPicker, Empty, Form, Input, Modal, Tooltip} from 'antd'
import { useState } from 'react'
import RapCard from './components/RapCard';
import FormItem from 'antd/es/form/FormItem';
import TextArea from 'antd/es/input/TextArea';
import { useNote } from './zustand/useNote';
import {nanoid} from 'nanoid';
import moment from "moment";
import ViewCard from './components/ViewCard';
import 'remixicon/fonts/remixicon.css'

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [read, setRead] = useState(null);
  const [form] = Form.useForm();
  const {song, setSong} = useNote();

  const handleClose = () => {
      setIsOpen(false)
      form.resetFields();
  }
  const createSong = (value) => {
    value.id = nanoid();
    value.date = moment().format("DD MMMM YYYY, hh:mm A");
    handleClose();
    console.log(value);
    setSong(value);
  }

  
  
  return (
    <>
      <div className='bg-slate-400 h-screen w-screen flex justify-center items-center gap-5 p-5'>

        {/* left div  --------------------------------------------------------------*/}
        <div className='w-[40%] h-full'>
          <Card style={{height:"100%"}} className='overflow-y-scroll hide-scrollbar'>
            {
              song.length <= 0 && 
              <Empty 
                image={Empty.PRESENTED_IMAGE_DEFAULT}
                imageStyle={{ height: 150 }}   // Increase height
                description="Click add lyric to compose song."
                className='w-full h-[89vh] flex flex-col justify-center items-center'
              />
            }
            {
              song.map((item, index)=>(
                <div key={index} onClick={()=>setRead(item)}>
                  <RapCard c={index+1} songName={item.Name} hook={item.hook} id={item.id} date={item.date}/>
                </div>
              ))
            }
            
          </Card>
          
        </div>

        {/* right div  --------------------------------------------------------------*/}
        <div className='w-[60%] h-full'>
          <Card style={{height:"100%"}} extra={
            <Tooltip>
              <Button size='large' onClick={()=>setIsOpen(true)} className='px-10! my-5! bg-indigo-400! text-white!'>Add lyrics</Button>
              <i className="ri-delete-bin-line text-2xl mx-5"></i>

            </Tooltip>
          }>
            {
              read === null ? 
              <div>
                <Empty 
                image={Empty.PRESENTED_IMAGE_DEFAULT}
                imageStyle={{ height: 150 }}   // Increase height
                description="Click song to view"
                className='w-full flex h-[50vh] flex-col justify-center items-center'
              />
              </div>
              : 
              <div>
                <ViewCard title={read.Name} date={read.date} hook={read.hook} lyric={read.lyric}/>
              </div>
            }
          </Card>
        </div>

        {/* model ---------------------------------------- */}
          <Modal
            open={isOpen}
            onCancel={handleClose}
            footer={null}
            centered
            width={750}
            maskClosable={false}
          >
            <div className="p-4 text-lg h-[600px]">
              <Form layout='vertical' form={form} onFinish={createSong}>
                <FormItem
                label="Song Name"
                name="Name"
                rules={[{required:true}]}
                >
                  <Input size='large'/>
                </FormItem>

                <FormItem
                label="Hook of the song"
                name="hook"
                rules={[{required:true}]}
                >
                  <TextArea className='h-[100px]!'/>
                </FormItem>

                <FormItem
                label="Lyric of the song"
                name="lyric"
                rules={[{required:true}]}
                >
                  <TextArea className='bg-gray-50! text-black! focus:border-green-400! h-[240px]!'/>
                </FormItem>

                <FormItem>
                  <Button size='large' className='px-15!' type='primary' htmlType='submit'>Done</Button>
                </FormItem>

              </Form>              
            </div>
          </Modal>


      </div>
    </>
  )
}

export default App