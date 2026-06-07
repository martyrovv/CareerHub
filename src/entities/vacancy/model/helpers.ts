export function formatSalary(salaryFrom?: number, salaryTo?: number) {
  if (salaryFrom && salaryTo) {
    return `${salaryFrom.toLocaleString("ru-RU")} - ${salaryTo.toLocaleString("ru-RU")} ₽`;
  }

  if (salaryFrom) {
    return `от ${salaryFrom.toLocaleString("ru-RU")} ₽`;
  }

  if (salaryTo) {
    return `до ${salaryTo.toLocaleString("ru-RU")} ₽`;
  }

  return "Зарплата не указана";
}
