REST - Representational State Transfer API
API - Aplication Programing Interface

JSON - обьекты

1. Resources

- URL - доступно по адресу - доступно по пути path
  URL - unified resource locator

Существительные - чаще всего во множественном числе
/users - получить всех пользователей [{...}, {...}]
/users/18 - получить юзера 18
/users/{id} - переменная пути
/users/:id -

/getAllUsers -> плохой нейминг XXXXXXX

самый подходящий стиль написания путей - kebab case
/my-profile

/users/18/posts -> посты юзера с id 18

/users/posts/26/comments --> излишняя вложенность

/posts/26/comments -> комментарии к посту 26

2. Methods

- GET /users - READ возвращает массив всех пользователей
- POST /users - CREATE создать нового пользователя
- DELETE /users/:id - DELETE удалить пользователя с указанным id
- PUT /users/:id - EDIT - UPDATE отредактировать пользователя с указанным id
- PATCH /users/:id - отредактировать частично пользователя с указанным id

CRUD - create read update delete

3. Stateless
   Each request is independent

- информация должна содержаться в самом запросе (auth, data)

4. Standart HTTP status

200 - ok - success
201 - created
...
200 - 299 - успех
300 - 399 - redirect
400 - 499 - errors
500 + Server error ошибка сервера

5. JSON format
   send / receive JSON

{
name:"John",
age: 18
}
