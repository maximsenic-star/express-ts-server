// layer - слои
// responsibility - у каждого своя зона ответственности

- repository - persistance layer - только хранение - чтение, запись в бд
- domain - entity - а с чем мы работаем? С какой сущностью - типы и схемы

- service - business logic - все if else

- controller - обработка информации

router -> controller -> service -> repository
