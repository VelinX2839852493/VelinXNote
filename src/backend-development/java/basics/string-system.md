---
title: 字符串体系
icon: font
tag:
  - Java
---

###  `String` vs `StringBuilder` vs `StringBuffer`

- **`String`（不可变，天然线程安全）**：一旦创建内容就**无法更改**。每次做拼接或替换，底层都会重新生成一个新的 `String` 对象。读取时安全省心，但如果在循环中频繁拼接（`concat` 方法），会产生大量废弃对象并增加内存压力。
- **`StringBuilder`（可变，非线程安全）**：就像**可以随时擦写的白板**，所有的追加、插入、删除都在同一个对象内部直接完成，不会反复创建新对象。由于**没有同步锁**开销，它的执行速度通常最快，是**单线程**拼接字符串的首选。
- **`StringBuffer`（可变，线程安全）**：相当于**加了门锁的白板**，功能和 `StringBuilder` 基本一致，但公开操作方法都加了 `synchronized` 同步锁，确保多个线程同时修改时数据不会错乱。受加锁开销影响，单线程下的执行速度一般慢于 `StringBuilder`。


### String可以被继承吗？

**因为== `String` 类被 `final` 修饰，禁止任何类继承它。**

#### 为什么 String 要设计成 final？

1. **保证不可变性**：防止子类通过重写方法破坏字符串的不可变语义。
2. **保证安全性**：字符串常用于文件路径、数据库连接、类名等敏感场景，防止子类篡改行为。
3. **保证哈希值稳定**：便于缓存哈希值，适合作为 `HashMap` 的键。
4. **支持字符串常量池复用**：多个引用可以安全地共享同一个字符串对象。

### String类有哪些方法？

| 分类       | 方法                                        | 作用                      |
| -------- | ----------------------------------------- | ----------------------- |
| 基本操作     | `length()`                                | 获取字符串长度                 |
|          | `charAt(int index)`                       | 获取指定索引处的字符              |
|          | `isEmpty()`                               | 判断字符串长度是否为 0            |
|          | `isBlank()`                               | 判断是否为空或仅包含空白字符（JDK 11+） |
| 字符串比较    | `equals(Object obj)`                      | 比较字符串内容                 |
|          | `equalsIgnoreCase(String str)`            | 忽略大小写比较                 |
|          | `compareTo(String str)`                   | 按字典顺序比较                 |
| 字符串查找    | `indexOf(String str)`                     | 返回首次出现的索引               |
|          | `lastIndexOf(String str)`                 | 返回最后出现的索引               |
|          | `contains(CharSequence s)`                | 判断是否包含指定子串              |
|          | `startsWith(String prefix)`               | 判断是否以指定前缀开头             |
|          | `endsWith(String suffix)`                 | 判断是否以指定后缀结尾             |
| 字符串截取    | `substring(int beginIndex)`               | 从指定位置截取到末尾              |
|          | `substring(int beginIndex, int endIndex)` | 截取指定范围，左闭右开             |
| 字符串分割与拼接 | `split(String regex)`                     | 按正则表达式分割成字符串数组          |
|          | `concat(String str)`                      | 拼接字符串                   |
|          | `String.join(delimiter, elements)`        | 使用指定分隔符拼接多个字符串          |
| 字符串替换    | `replace(target, replacement)`            | 替换所有匹配的字面内容             |
|          | `replaceFirst(regex, replacement)`        | 替换第一个正则匹配项              |
|          | `replaceAll(regex, replacement)`          | 替换所有正则匹配项               |
| 格式处理     | `trim()`                                  | 去除首尾编码值不大于 `U+0020` 的字符 |
|          | `strip()`                                 | 去除首尾空白字符（JDK 11+）       |
|          | `toUpperCase()`                           | 转换为大写                   |
|          | `toLowerCase()`                           | 转换为小写                   |
| 类型转换     | `toCharArray()`                           | 转换为 `char[]`            |
|          | `getBytes()`                              | 按默认字符集转换为 `byte[]`      |
|          | `String.valueOf()`                        | 将其他类型转换为字符串             |
| 常量池      | `intern()`                                | 返回字符串常量池中的规范化引用         |




