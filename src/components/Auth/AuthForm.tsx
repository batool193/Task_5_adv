
import { Card, Form, Button, Row, Col, Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import type { AddItem, FormProps, LoginInterface, RegisterInterface } from '../../interfaces';
import type { FormEvent } from 'react';

type AnyData = AddItem | RegisterInterface | LoginInterface;
const AuthForm = <T extends AnyData>({
  title,
  description,
  inputs,
  dataHandle,
  submit,
  tolink,
  link,
}: FormProps<T>) => {
  let data = {} as T;

  const sendData = (event: FormEvent) => {
    event.preventDefault();
    dataHandle(data);
  };

  return (
    <div>
      <Card>
        <Card.Body>
          <Card.Title>
              focal<span>X</span>
          </Card.Title>

          <Card.Subtitle>
            {title}
          </Card.Subtitle>

          <Card.Text>
            {description}
          </Card.Text>

          <Form onSubmit={sendData}>
            <Row>
              {inputs.map((input, index) => (
                <Col key={index} xs={12} md={input.col ?? 12}>
                  {input.label && (
                    <Form.Label>{input.label}</Form.Label>
                  )}

                  <Form.Control
                    type={input.type}
                    placeholder={input.placeholder}
                    defaultValue={input.value}
                    onChange={(event: any) => {
                      data = {
                        ...data,
                        [input.name]:
                          input.type === 'file'
                            ? event.target.files?.[0]
                            : event.target.value,
                      };
                    }}
                  />
                  {
                    (input.type === 'file') && 
                    <Image src={input.value}/>
                  }
                </Col>
              ))}
            </Row>

            <Button
              type="submit"
              variant="warning"
            >
              {submit}
            </Button>

            <div>
              {link && <Link to={tolink}>{submit === 'SIGN IN' ? 'Create one' : 'Sign in'}</Link>}
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default AuthForm;
