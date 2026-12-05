## HOC для контроля доступа

![CI](https://github.com/Ekaterina-siryk/HOC2/actions/workflows/deploy.yml/badge.svg) 

## Цель 

Создать компонент высшего порядка (HOC) withAuthorization, который ограничивает доступ к обрабатываемому компоненту на основе роли текущего пользователя. HOC должен проверить, есть ли у пользователя необходимые права, и в зависимости от этого либо отрисовать исходный компонент, либо показать заглушку с сообщением об отсутствии доступа.

## Ссылки 
* **Демо-страница:** [https://ekaterina-siryk.github.io/HOC2/](https://ekaterina-siryk.github.io/HOC2/)
* **Репозиторий:** [https://github.com/Ekaterina-siryk/HOC2.git](https://github.com/Ekaterina-siryk/HOC2.git)

## Структура проекта 

src/
  hoc/
    withAuthorization.tsx      // реализация HOC
  components/
    AccessDenied.tsx   // компонент с сообщением об отказе в доступе
    AdminPanel.tsx   // пример компонента, защищённого HOC
  App.tsx
  types.ts   // содержит интерфейс CurrentUser
  index.tsx