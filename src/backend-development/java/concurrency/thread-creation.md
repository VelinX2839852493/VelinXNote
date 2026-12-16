---
title: 线程创建方式与核心方法辨析
icon: code-branch
tag:
  - Java
  - 并发编程
---
## start() 和 run()
start() 用新线程运行
run()自己直接运行

## sleep() 和 wait()

sleep()  拿着锁，直接按时间睡觉
wait() 锁交出去，等待别的线程完成通知

## join() 和 yield()

join() 等别的线程做完通知
yield() 愿意暂时让出 CPU，可能别人不用就没效果了






















