import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useState } from 'react';
import { Button, Card, Col, FloatingLabel, Form, FormGroup, Row } from 'react-bootstrap'

export default function CreateTaskUI() {

    // const [title, updateTitle] = useState({ value: "", isValid: false, message: "" })


    // function handleTitleChange(e) {
    //     const temp = e.target.value;
    //     if (temp) {
    //         if (temp.length >= 10 && temp.length <= 200) {
    //             updateTitle({ value: temp, isValid: true, message: "" })
    //         }
    //         else {
    //             updateTitle({ value: temp, isValid: false, message: "title must have 10 to 200 characters" })
    //         }
    //     }
    //     else {
    //         updateTitle({ value: temp, isValid: false, message: "title is required" })
    //     }
    // }


    const [task, updateTask] = useState({
        title: { value: "", isValid: false, message: "" },
        progress: { value: 0, isValid: true, message: "" },
        dueDate: { value: new Date(), isValid: true, message: "" },
        description: { value: "", isValid: true, message: "" }
    });


    function handleTitleChange(e) {
        const temp = e.target.value;
        if (temp) {
            if (temp.length >= 10 && temp.length <= 200) {
                updateTask({ ...task, title: { value: temp, isValid: true, message: "" } })
            }
            else {
                updateTask({ ...task, title: { value: temp, isValid: false, message: "title must have 10 to 200 characters" } })
            }
        }
        else {
            updateTask({ ...task, title: { value: temp, isValid: false, message: "title is required" } })
        }
    }

    function handleProgressChange(e) {
        const temp = Number(e.target.value);
        if (temp >= 0 && temp <= 100) {
            updateTask({ ...task, progress: { value: temp, isValid: true, message: "" } })
        }
        else {
            updateTask({ ...task, progress: { value: temp, isValid: false, message: "progress must be 0 to 100 percent" } })
        }
    }


    function handleAddClick(){
        if(task.title.isValid && task.progress.isValid){
            alert(`${task.title.value}, ${task.progress.value}`);
        }
        else {
            alert("invalid input");
        }
    }





    return (
        <>
            <Card>
                <Card.Body>
                    <Form>
                        <FormGroup className='mb-3' >
                            <FloatingLabel
                                controlId="ddlCategory"
                                label="Category"
                            >
                                <Form.Select>
                                    <option value="0"> Select Category </option>
                                    <option value="1"> Learning </option>
                                    <option value="2"> Office </option>
                                    <option value="3"> Personal </option>
                                </Form.Select>
                            </FloatingLabel>
                            <Form.Text id="hlpTitle" className='text-danger'> 10 to 300 characcter </Form.Text>
                        </FormGroup>
                        <FormGroup className='mb-3' >
                            <FloatingLabel
                                controlId="txtTitle"
                                label="Title"
                            >
                                <Form.Control type="text" placeholder="" onChange={handleTitleChange} />
                            </FloatingLabel>
                            <Form.Text className='text-danger'> {task.title.message} </Form.Text>
                        </FormGroup>
                        <FormGroup className='mb-3' >
                            <FloatingLabel
                                controlId="txtDescription"
                                label="Description"
                            >
                                <Form.Control as="textarea" rows={10} style={{ height: "200px" }} placeholder="" />
                            </FloatingLabel>
                            <Form.Text id="hlpDescription" className='text-danger'> 10 to 1500 characcter </Form.Text>
                        </FormGroup>
                        <Row className='mb-3' >
                            <Col className='pe-1'>
                                <FloatingLabel
                                    controlId="txtDueDate"
                                    label="Due Date"
                                >
                                    <Form.Control type="date" min={new Date(2026, 3, 1)} max={new Date(2026, 12, 31)} step="1" placeholder="" />
                                </FloatingLabel>
                                <Form.Text id="hlpTitle" className='text-danger'> 1 to 100 </Form.Text>
                            </Col>
                            <Col>
                                <FloatingLabel
                                    controlId="txtProgress"
                                    label="Progress"
                                >
                                    <Form.Control type="number" min="0" max="100" step="1" placeholder="" onChange={handleProgressChange} />
                                </FloatingLabel>
                                <Form.Text id="hlpTitle" className='text-danger'> {task.progress.message} </Form.Text>
                            </Col>
                        </Row>
                        <div className='mb-3'  >
                            <Button type='button' className='btn btn-primary btn-wide' onClick={handleAddClick} > <FontAwesomeIcon icon="fas fa-floppy-disk" /> Add Task</Button>&nbsp;&nbsp;
                            <Button type='button' className='btn btn-danger btn-wide'> <FontAwesomeIcon icon="fas fa-times" /> Close</Button>
                        </div>

                    </Form>
                </Card.Body>
            </Card>
        </>
    )
}