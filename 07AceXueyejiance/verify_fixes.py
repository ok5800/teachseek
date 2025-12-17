#!/usr/bin/env python3
# 验证HTML文件中的所有单选按钮是否都有label标签和title属性

import re

# 读取文件内容
file_path = '/Users/hh101/Desktop/2025HTML/Cursor/0411A-ing/07AceXueyejiance/07Ace_publish_assessment.html'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

print("开始验证HTML文件中的可访问性修复情况...")
print("=" * 50)

# 1. 统计总共有多少个单选按钮
total_radio_pattern = r'<input\s+type=["\']radio["\']'
total_radios = len(re.findall(total_radio_pattern, content))
print(f"1. 总共有 {total_radios} 个单选按钮")

# 2. 检查有多少个单选按钮有id属性
radio_with_id_pattern = r'<input\s+type=["\']radio["\'].*?id=["\'](.*?)["\']'
radio_with_id = len(re.findall(radio_with_id_pattern, content))
print(f"2. 有 {radio_with_id} 个单选按钮有id属性")

# 3. 检查有多少个单选按钮有title属性
radio_with_title_pattern = r'<input\s+type=["\']radio["\'].*?title=["\'](.*?)["\']'
radio_with_title = len(re.findall(radio_with_title_pattern, content))
print(f"3. 有 {radio_with_title} 个单选按钮有title属性")

# 4. 检查有多少个单选按钮有对应的label标签
# 先找到所有带id的radio，然后检查是否有对应的label
radio_ids = re.findall(radio_with_id_pattern, content)
label_count = 0
for radio_id in radio_ids:
    label_pattern = fr'<label\s+for=["\']{radio_id}["\']'
    if re.search(label_pattern, content):
        label_count += 1
print(f"4. 有 {label_count} 个单选按钮有对应的label标签")

# 5. 检查是否有遗漏的情况
if total_radios == radio_with_id == radio_with_title == label_count:
    print("=" * 50)
    print("✅ 所有验证通过！")
    print(f"   所有 {total_radios} 个单选按钮都已添加id、title属性和对应的label标签")
    print("   可访问性错误已全部修复")
else:
    print("=" * 50)
    print("❌ 验证失败！")
    if total_radios != radio_with_id:
        print(f"   - {total_radios - radio_with_id} 个单选按钮缺少id属性")
    if total_radios != radio_with_title:
        print(f"   - {total_radios - radio_with_title} 个单选按钮缺少title属性")
    if total_radios != label_count:
        print(f"   - {total_radios - label_count} 个单选按钮缺少对应的label标签")

print("=" * 50)
print("验证完成")